#!/usr/bin/env python3
"""
Local companion server for ECE-GY 6143 Mock Final Exam (E2).
Serves both `/mock-final-exam/` and `/reference-site/` on 127.0.0.1:8788,
and provides `/api/grade` to execute real PyTorch (Q3) and scikit-learn (Q17) grading!
"""
import argparse
import http.server
import json
import os
import subprocess
import sys
import tempfile
import webbrowser
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
ASSETS_WS = Path(__file__).resolve().parent / "assets" / "workspace"


def find_python_for(coding_id: str) -> list[str]:
    # Prefer uv cached environment for sklearn/pandas; conda vla for torch if needed
    uv_bin = Path("/opt/homebrew/bin/uv")
    vla_py = Path("/opt/homebrew/Caskroom/miniconda/base/envs/vla/bin/python3")
    if coding_id == "Q17" and uv_bin.exists():
        return [str(uv_bin), "run", "--offline", "--with", "numpy", "--with", "pandas", "--with", "scikit-learn", "python3"]
    if coding_id == "Q3" and vla_py.exists() and uv_bin.exists():
        # Run with uv --python pointing to vla or with sklearn+pandas
        return [str(uv_bin), "run", "--offline", "--python", str(vla_py), "--with", "pandas", "--with", "scikit-learn", "python3"]
    return [sys.executable]


GRADER_Q3 = r'''
import json, sys
import numpy as np
import pandas as pd
import torch
from torch import nn
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import f1_score

payload = json.loads(sys.stdin.read())
code = payload["c1"] + "\n\n" + payload["c2"]
df = pd.read_csv(payload["csv_path"])

ns = {
    "np": np, "pd": pd, "torch": torch, "nn": nn,
    "train_test_split": train_test_split,
    "StandardScaler": StandardScaler,
    "f1_score": f1_score,
    "df": df.copy(),
}
msgs = []
earned = 0.0
try:
    exec(code, ns)
except Exception as e:
    print(json.dumps({"earned": 0.0, "messages": [f"❌ Runtime exception: <code>{type(e).__name__}: {e}</code>"]}))
    sys.exit(0)

# Reference
X_ref = df.drop(columns=["visit_id", "days_to_readmission", "readmitted_30d"]).copy()
X_ref["discharge_acuity"] = X_ref["discharge_acuity"].map({"low": 1, "moderate": 2, "high": 3, "critical": 4})
y_ref = df["readmitted_30d"].copy()
Xtr_r, Xts_r, ytr_r, yts_r = train_test_split(X_ref, y_ref, test_size=0.2, stratify=y_ref, random_state=28)
sc_r = StandardScaler()
Xtr_std_r = sc_r.fit_transform(Xtr_r)
Xts_std_r = sc_r.transform(Xts_r)

if "Xtr" in ns and isinstance(ns["Xtr"], pd.DataFrame) and list(ns["Xtr"].columns) == list(X_ref.columns) and ns["Xtr"].shape == Xtr_r.shape:
    earned += 2.5
    msgs.append("✅ [2.5/2.5] Xtr / Xts columns, ordinal mapping, and stratified split match")
else:
    msgs.append("❌ [0/2.5] Xtr / Xts missing or wrong columns/shape (remember to exclude visit_id and days_to_readmission)")

if "Xtr_std" in ns and "Xts_std" in ns and np.allclose(ns["Xtr_std"], Xtr_std_r, atol=1e-5) and np.allclose(ns["Xts_std"], Xts_std_r, atol=1e-5):
    earned += 2.5
    msgs.append("✅ [2.5/2.5] Leak-free StandardScaler (fit on Xtr, transform on Xts) verified")
else:
    msgs.append("❌ [0/2.5] Xtr_std / Xts_std mismatch (fit StandardScaler ONLY on Xtr)")

if "model" in ns and isinstance(ns["model"], nn.Module) and not ns["model"].training:
    earned += 2.0
    msgs.append("✅ [2.0/2.0] PyTorch nn.Module trained and placed in model.eval() mode")
else:
    msgs.append("❌ [0/2.0] model missing or still in training mode (call model.eval() before inference!)")

if "yts_prob" in ns and "yts_hat" in ns and "f1" in ns:
    probs = np.asarray(ns["yts_prob"]).reshape(-1)
    hats = np.asarray(ns["yts_hat"]).reshape(-1)
    expected_hats = (probs >= 0.40).astype(int)
    expected_f1 = float(f1_score(yts_r, expected_hats))
    if probs.shape == (len(yts_r),) and np.all((probs >= 0) & (probs <= 1)) and np.array_equal(hats, expected_hats) and abs(float(ns["f1"]) - expected_f1) < 1e-4 and expected_f1 > 0.50:
        earned += 3.0
        msgs.append(f"✅ [3.0/3.0] yts_prob, threshold 0.40 predictions, and test F1 ({expected_f1:.3f}) verified")
    else:
        msgs.append(f"❌ [0/3.0] Prediction contract or F1 check failed (got f1={ns.get('f1')})")
else:
    msgs.append("❌ [0/3.0] Missing yts_prob, yts_hat, or f1")

print(json.dumps({"earned": round(earned, 2), "messages": msgs}))
'''

GRADER_Q17 = r'''
import json, sys
import numpy as np
import pandas as pd
from sklearn.model_selection import GroupKFold
from sklearn.preprocessing import StandardScaler
from sklearn.feature_selection import SelectPercentile, f_classif
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import balanced_accuracy_score

payload = json.loads(sys.stdin.read())
code = "\n\n".join(payload.get(k, "") for k in ["p1", "p2", "p3", "p4"])
df_tr = pd.read_csv(payload["train_csv"])
df_ts = pd.read_csv(payload["test_csv"])

ns = {
    "np": np, "pd": pd,
    "GroupKFold": GroupKFold,
    "StandardScaler": StandardScaler,
    "SelectPercentile": SelectPercentile,
    "f_classif": f_classif,
    "LogisticRegression": LogisticRegression,
    "balanced_accuracy_score": balanced_accuracy_score,
    "df_tr": df_tr.copy(),
    "df_ts": df_ts.copy(),
}
msgs = []
earned = 0.0
try:
    exec(code, ns)
except Exception as e:
    print(json.dumps({"earned": 0.0, "messages": [f"❌ Runtime exception: <code>{type(e).__name__}: {e}</code>"]}))
    sys.exit(0)

# Reference computation
drop_cols = ["turbine_id", "post_inspection_downtime_hr", "gearbox_fault"]
X_tr_r = df_tr.drop(columns=drop_cols).copy()
X_ts_r = df_ts.drop(columns=drop_cols).copy()
y_tr_r = df_tr["gearbox_fault"].copy()
y_ts_r = df_ts["gearbox_fault"].copy()
cmap = {"passive": 0, "standard": 1, "active": 2}
X_tr_r["cooling_mode"] = X_tr_r["cooling_mode"].map(cmap)
X_ts_r["cooling_mode"] = X_ts_r["cooling_mode"].map(cmap)
X_tr_r = pd.get_dummies(X_tr_r, columns=["coastal_sector"], dtype=int)
X_ts_r = pd.get_dummies(X_ts_r, columns=["coastal_sector"], dtype=int).reindex(columns=X_tr_r.columns, fill_value=0)

sc_b = StandardScaler()
clf_b = LogisticRegression(C=10.0, max_iter=1000, random_state=20).fit(sc_b.fit_transform(X_tr_r), y_tr_r)
bal_base_r = float(balanced_accuracy_score(y_ts_r, clf_b.predict(sc_b.transform(X_ts_r))))

C_grid = [0.005, 0.02, 0.1, 0.5, 5.0]
gkf = GroupKFold(n_splits=5)
val_r = np.zeros((5, 5))
for i, c_val in enumerate(C_grid):
    for j, (ti, vi) in enumerate(gkf.split(X_tr_r, y_tr_r, groups=df_tr["turbine_id"])):
        sc = StandardScaler()
        xtr_f = sc.fit_transform(X_tr_r.iloc[ti])
        xva_f = sc.transform(X_tr_r.iloc[vi])
        sel = SelectPercentile(f_classif, percentile=15)
        xtr_s = sel.fit_transform(xtr_f, y_tr_r.iloc[ti])
        xva_s = sel.transform(xva_f)
        m = LogisticRegression(C=c_val, max_iter=1000, random_state=20).fit(xtr_s, y_tr_r.iloc[ti])
        val_r[i, j] = balanced_accuracy_score(y_tr_r.iloc[vi], m.predict(xva_s))

means_r = np.mean(val_r, axis=1)
ses_r = np.std(val_r, axis=1, ddof=0) / np.sqrt(4)
bi = int(np.argmax(means_r))
c_best_r = float(C_grid[bi])
target_r = float(means_r[bi] - ses_r[bi])
c_onese_r = float(np.min(np.array(C_grid)[means_r >= target_r]))

sc_f = StandardScaler()
sel_f = SelectPercentile(f_classif, percentile=15)
xtr_all = sel_f.fit_transform(sc_f.fit_transform(X_tr_r), y_tr_r)
xts_all = sel_f.transform(sc_f.transform(X_ts_r))
clf_f = LogisticRegression(C=c_onese_r, max_iter=1000, random_state=20).fit(xtr_all, y_tr_r)
bal_final_r = float(balanced_accuracy_score(y_ts_r, clf_f.predict(xts_all)))

if "bal_acc_base" in ns and abs(float(ns["bal_acc_base"]) - bal_base_r) < 1e-4:
    earned += 5.0
    msgs.append(f"✅ [5/5] Part 1: Feature encoding, column alignment, and baseline ({bal_base_r:.4f}) verified")
else:
    msgs.append(f"❌ [0/5] Part 1 mismatch (expected bal_acc_base={bal_base_r:.4f}, got {ns.get('bal_acc_base')})")

if "val_scores" in ns and np.asarray(ns["val_scores"]).shape == (5, 5) and np.allclose(ns["val_scores"], val_r, atol=1e-4):
    earned += 7.0
    msgs.append("✅ [7/7] Part 2: Leak-free GroupKFold + fold-local StandardScaler & SelectPercentile verified")
else:
    msgs.append("❌ [0/7] Part 2 val_scores mismatch (ensure StandardScaler & SelectPercentile are fit inside each fold)")

if "C_best" in ns and "score_target" in ns and "C_one_se" in ns and abs(float(ns["C_best"]) - c_best_r) < 1e-6 and abs(float(ns["score_target"]) - target_r) < 1e-4 and abs(float(ns["C_one_se"]) - c_onese_r) < 1e-6:
    earned += 4.0
    msgs.append(f"✅ [4/4] Part 3: C_best={c_best_r}, score_target={target_r:.4f}, C_one_se={c_onese_r} verified")
else:
    msgs.append(f"❌ [0/4] Part 3 selection mismatch (expected C_best={c_best_r}, C_one_se={c_onese_r})")

if "bal_acc_final" in ns and "y_ts_prob_final" in ns and abs(float(ns["bal_acc_final"]) - bal_final_r) < 1e-4:
    earned += 4.0
    msgs.append(f"✅ [4/4] Part 4: Full refit & final test Balanced Accuracy ({bal_final_r:.4f}) verified")
else:
    msgs.append(f"❌ [0/4] Part 4 final evaluation mismatch (expected bal_acc_final={bal_final_r:.4f})")

print(json.dumps({"earned": round(earned, 2), "messages": msgs}))
'''


class ExamHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(REPO_ROOT), **kwargs)

    def log_message(self, fmt, *args):
        pass

    def _send_json(self, code: int, obj: dict):
        data = json.dumps(obj).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path.startswith("/api/ping"):
            return self._send_json(200, {"ok": True})
        return super().do_GET()

    def do_POST(self):
        if self.path == "/api/grade":
            length = int(self.headers.get("Content-Length", "0"))
            body = json.loads(self.rfile.read(length).decode("utf-8"))
            cid = body.get("codingId")
            cells = body.get("cells", {})
            if cid == "Q3":
                cmd = find_python_for("Q3") + ["-c", GRADER_Q3]
                inp = {**cells, "csv_path": str(ASSETS_WS / "Q3_pytorch_readmission" / "data.csv")}
            elif cid == "Q17":
                cmd = find_python_for("Q17") + ["-c", GRADER_Q17]
                inp = {
                    **cells,
                    "train_csv": str(ASSETS_WS / "Q17_turbine_pipeline" / "train.csv"),
                    "test_csv": str(ASSETS_WS / "Q17_turbine_pipeline" / "test.csv"),
                }
            else:
                return self._send_json(400, {"error": "Unknown codingId"})
            try:
                proc = subprocess.run(
                    cmd,
                    input=json.dumps(inp),
                    text=True,
                    capture_output=True,
                    cwd=tempfile.gettempdir(),
                    timeout=35,
                )
                if proc.returncode == 0 and proc.stdout.strip():
                    return self._send_json(200, json.loads(proc.stdout.strip().splitlines()[-1]))
                return self._send_json(200, {
                    "earned": 0.0,
                    "messages": [f"❌ Execution error: <code>{(proc.stderr or proc.stdout)[-300:]}</code>"]
                })
            except subprocess.TimeoutExpired:
                return self._send_json(200, {"earned": 0.0, "messages": ["❌ Execution timed out (>35s)"]})
        return self._send_json(404, {"error": "Not found"})


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--port", type=int, default=8788)
    ap.add_argument("--no-open", action="store_true")
    args = ap.parse_args()

    os.chdir(tempfile.gettempdir())
    server = http.server.ThreadingHTTPServer(("127.0.0.1", args.port), ExamHandler)
    url = f"http://127.0.0.1:{args.port}/mock-final-exam/"
    print(f"Mock Final Exam running at: {url}")
    if not args.no_open:
        webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
