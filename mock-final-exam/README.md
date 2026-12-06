# Mock E2: Practice Final Exam (PrairieLearn Simulation)

Self-authored 100-point interactive final mock exam for **NYU ECE-GY 6143 Introduction to Machine Learning**, styled after the PrairieLearn exam environment (`Q1` Reference Workspace + `Q2–Q17` covering Weeks 1–11).

- **Online (GitHub Pages)**: Static interactive exam with password lock, KaTeX math, bilingual translation toggle (`原题中文直译`), lecture concept cards (`对应课件知识点提示`), instant auto-grading, built-in calculator, 120-minute timer, and embedded `Q1` API documentation browser.
- **Local Live Python Autograder** (executes real `PyTorch` for Q3 and `scikit-learn` for Q17):
  ```bash
  python3 mock-final-exam/serve.py
  ```
  Then open <http://127.0.0.1:8788/mock-final-exam/> (or double-click `Start-Mock-Exam.command` on macOS).

*Disclaimer: All questions, figures, and datasets in `mock-final-exam/` are 100% original synthetic practice materials created for study purposes; no instructor raw slides, homework files, or personal exam submissions are included.*
