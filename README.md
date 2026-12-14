![Aravind Nurandayyanmath · Full-stack applications   •   Machine learning](docs/header.svg)

![Java](https://img.shields.io/badge/Java-1354a8?style=flat-square) ![Spring Boot](https://img.shields.io/badge/Spring%20Boot-076880?style=flat-square) ![React](https://img.shields.io/badge/React-623bac?style=flat-square) ![TypeScript](https://img.shields.io/badge/TypeScript-1354a8?style=flat-square) ![Python](https://img.shields.io/badge/Python-076880?style=flat-square) ![SQL](https://img.shields.io/badge/SQL-623bac?style=flat-square)

I build web applications and explore machine learning in Python. I’m especially interested in how a rule travels from a form to an API, how the database records the result, and how a test can catch a mistake in that process.

## Selected work

[![Payroll Approval Portal · React, Spring Boot and PostgreSQL](docs/payroll.svg)](https://github.com/aravindgn12/Demo/tree/3deca11032745a21d620ddc5a18075f67beab11d)

A payroll simulation with separate operator and approver roles. The server calculates the number of approvals from the submitted payments and tracks distinct reviewers.

[View the application](https://github.com/aravindgn12/Demo/tree/3deca11032745a21d620ddc5a18075f67beab11d) · [See the interface](https://github.com/aravindgn12/Demo/blob/3deca11032745a21d620ddc5a18075f67beab11d/docs/preview.png) · [Read the workflow tests](https://github.com/aravindgn12/Demo/blob/3deca11032745a21d620ddc5a18075f67beab11d/backend/src/test/java/com/payrollbackend/WorkflowTest.java)

[![Book Catalog Manager · Angular, Express and MySQL](docs/catalog.svg)](https://github.com/aravindgn12/Front-end/tree/3a3b6bd3fcb3197bb6707ac1ff748df942614691)

An Angular catalog for recording and finding books. One transaction writes both the publication record and its subject details. A second routine searches across titles, authors, publishers and dates.

[Explore the catalog](https://github.com/aravindgn12/Front-end/tree/3a3b6bd3fcb3197bb6707ac1ff748df942614691) · [See the form](https://github.com/aravindgn12/Front-end/blob/3a3b6bd3fcb3197bb6707ac1ff748df942614691/docs/preview.png) · [Inspect the SQL](https://github.com/aravindgn12/Front-end/blob/3a3b6bd3fcb3197bb6707ac1ff748df942614691/database/schema.sql)

[![Applied ML Projects · TensorFlow and PyTorch](docs/ml.svg)](https://github.com/aravindgn12/Ai-Ml/tree/ff0d9e095146a9a4a258427b621c93bc81003e30)

Two experiments with CPU examples. The vision project checks a four-class EfficientNetB3 model. The translation project checks that the Transformer decoder cannot look ahead at future target characters.

[Image classification](https://github.com/aravindgn12/Ai-Ml/tree/ff0d9e095146a9a4a258427b621c93bc81003e30/brain-tumor-classification) · [English → Hindi translation](https://github.com/aravindgn12/Ai-Ml/tree/ff0d9e095146a9a4a258427b621c93bc81003e30/english-hindi-translation)

<details>
<summary><strong>Inside the payroll approval flow</strong></summary>

```mermaid
flowchart LR
  A[Operator] --> B[React form]
  B --> C[Spring Boot API]
  C --> D[Validate rows and set approval count]
  D --> E[(PostgreSQL)]
  F[Approver] --> G[Review and confirm]
  G --> C
  C --> H[Record decision]
  H --> E
```

A useful boundary case is an INR batch totaling exactly ₹2,500,000. The API requires three approvals. The integration test submits the payment rows and checks the calculated threshold, initial status and authenticated creator.

</details>

<details>
<summary><strong>Run a project locally</strong></summary>

- **Payroll** uses Maven, Java 17, PostgreSQL and React. The API tests use an in-memory database.
- **Catalog** uses Angular, Express and MySQL. The HTTP tests run independently of MySQL.
- **ML** uses separate Python environments. Both baseline scripts can run a synthetic check without a training dataset.

Each project includes setup instructions, source code and verification steps.

</details>
