// Original study companion: not a copy of the instructor's copyrighted handout.
window.STUDY_SHEET = `
<h1>Data Operations Reference Sheet</h1>
<p class="muted">Practice edition · NumPy and pandas</p>
<p>An independently written companion covering the same kinds of data operations as the exam reference. Examples are generic, not solutions to the practice exam.</p>
<h2>Arrays, tables and axes</h2>
<ul><li>A NumPy vector has shape <code>(n,)</code>; a feature matrix usually has shape <code>(n_samples, n_features)</code>.</li><li><code>axis=0</code> aggregates down the rows, producing one result per column. <code>axis=1</code> aggregates across columns, producing one result per row.</li><li>A pandas <code>DataFrame</code> is two-dimensional and a <code>Series</code> is one-dimensional. Both carry labels.</li><li><code>.loc</code> selects by label; <code>.iloc</code> selects by integer position.</li></ul>
<pre>import numpy as np
import pandas as pd

X = np.array([[2., 12.], [4., 18.], [6., 24.]])
df = pd.DataFrame({
    "size": [2, 4, 6],
    "group": ["a", "a", "b"],
    "value": [12., 18., 24.]
}, index=["row_a", "row_b", "row_c"])</pre>
<h2>Common operations</h2>
<div class="table-wrap"><table><thead><tr><th>Task</th><th>NumPy</th><th>pandas</th></tr></thead><tbody>
${[
['Inspect shape and type','X.shape  # (3, 2)\nX.ndim\nX.dtype','df.shape  # (3, 3)\ndf.columns\ndf.index\ndf.dtypes'],
['Select one column','X[:, 0]','df["size"]  # Series'],
['Select several columns','X[:, [0, 1]]','df[["size", "value"]]  # DataFrame'],
['Select a row','X[1]','df.iloc[1]\ndf.loc["row_b"]'],
['Filter rows','X[X[:, 0] > 2]','df[df["size"] > 2]'],
['Sort rows','order = np.argsort(X[:, 0])\nX[order]','df.sort_values("size")'],
['Preserve feature/target pairing','order = np.argsort(X[:, 0])\nXs, ys = X[order], y[order]','dfs = df.sort_values("size")\nys = y.loc[dfs.index]'],
['Conditional values','np.where(X > 10, X, 0)','df["value"].where(df["value"] > 15, 0)'],
['Find matching positions / labels','np.where(X[:, 0] > 2)[0]','df.index[df["size"] > 2]'],
['Aggregate','np.mean(X, axis=0)','df.mean(numeric_only=True)'],
['Find maximum location','np.argmax(X[:, 0])','df["value"].idxmax()'],
['Group and aggregate','—','df.groupby("group")["value"].mean()'],
['Join columns','np.column_stack([a, b])','pd.concat([left, right], axis=1)'],
['Reshape / keep two dimensions','x.reshape(-1, 1)\nx.reshape(1, -1)','df[["size"]]'],
['Derived feature','np.column_stack([X, X[:, 0] ** 2])','df.assign(size_squared=df["size"] ** 2)'],
['Ordinal category','—','df["level"].map({"low": 0, "mid": 1, "high": 2})'],
['One-hot category','—','pd.get_dummies(df, columns=["group"], dtype=np.int32)'],
['Convert data type','X.astype(np.float64)','df["size"].astype(np.int32)'],
['Read data','np.load("array.npy")','pd.read_csv("table.csv")'],
['Convert containers','pd.DataFrame(X, columns=["a", "b"])','df[["size", "value"]].to_numpy()'],
['Copy before modification','X.copy()','df[["size", "value"]].copy()']
].map(row=>'<tr>'+row.map((s,i)=>i?'<td><pre>'+s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')+'</pre></td>':'<td>'+s+'</td>').join('')+'</tr>').join('')}
</tbody></table></div>
<h2>Look up the full API</h2><p>Search the function name above to find its signature, parameters, return values and examples. Available pages include <code>read_csv</code>, <code>map</code>, <code>get_dummies</code>, <code>train_test_split</code>, <code>TimeSeriesSplit</code>, <code>LinearRegression</code>, <code>Ridge</code> and <code>r2_score</code>.</p>
`;
