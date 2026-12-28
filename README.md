# John Research Notes

Short, reproducible research notes by Wei-Che Hung, collected as they develop.

Each note answers one question. It lives in its own folder, with the explanation,
figures, and supporting calculations kept together, and many notes carry a summary in
several languages.

**Every note is registered in the [research index](index.md).** This page only shows
the areas the notes cover.

## Areas

| Area | What it covers | Notes |
|---|---|---|
| [Statistics](index.md#statistics) | Confidence intervals, and comparing vectors by projection, correlation, and distance | 4 |
| [Machine Learning](index.md#machine-learning) | The classical classification family for medical data, one method per note: PCA, ICA, KNN, decision tree, random forest, LDA, SVM | 9 |
| [Thermal Dynamics](index.md#thermal-dynamics) | Thermal recovery curves of skin lesions, fitted parameters, the features built from them, and a bioheat simulator with known truth || 7 |
| [Medical Imaging](index.md#medical-imaging) | Diffuse optical imaging, from photon transport in tissue to oxygenation maps | 5 |
| [Quantum Computing](index.md#quantum-computing) | Grover search, QSVT, Dürr–Høyer minimum finding with its query bound, and the Interaction-Guided Schedule Oracle | 5 |
| [Basic Math](index.md#basic-math) | Practice quizzes and worked math material by course and topic | 128 |
| [Malti](index.md#malti) | 1,040 Maltese words in 52 sets of 20 by category, with word cards and choice cards | 1 |
| [Animations](index.md#animations) | Animated concept figures for mathematics, machine learning, and quantum search, with the style register | 22 |
| [Papers](index.md#papers) | Handwritten guides to the author's own papers, and the reading queue | 3 |
| [Field Notes](field-notes/index.md) | One idea at a time, worked through in several languages with the vocabulary alongside | 3 |

## How the repository is organised

```text
index.md                         every topic and paper, by area
topics/<area>/<note>/content.md  one note, with its media/ beside it
topics/basic-math/<note>/*.html  the note as a quiz or step-by-step page
papers/                          own-paper guides and the reading queue
field-notes/                     dated multi-language notes
```
