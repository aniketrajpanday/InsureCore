const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const products = [
  {
    id: 1,
    name: "Health Secure",
    type: "Health Insurance",
    premium: 5000,
    coverage: 500000,
  },
  {
    id: 2,
    name: "Life Protect",
    type: "Life Insurance",
    premium: 8000,
    coverage: 1000000,
  },
  {
    id: 3,
    name: "Motor Shield",
    type: "Vehicle Insurance",
    premium: 3500,
    coverage: 300000,
  },
];

let policies = [];
let claims = [];

app.get("/", (req, res) => {
  res.send("InsureCore API Running Successfully!");
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/policies", (req, res) => {
  res.json(policies);
});

app.post("/api/policies", (req, res) => {
  const { customerName, productId } = req.body;

  const product = products.find((item) => item.id === Number(productId));

  if (!customerName || !product) {
    return res.status(400).json({
      message: "Valid customer name and product are required",
    });
  }

  const policy = {
    id: Date.now(),
    customerName,
    product: product.name,
    premium: product.premium,
    coverage: product.coverage,
    status: "Active",
  };

  policies.push(policy);

  res.status(201).json(policy);
});

app.get("/api/claims", (req, res) => {
  res.json(claims);
});

app.post("/api/claims", (req, res) => {
  const { policyId, description, amount } = req.body;

  const policy = policies.find((item) => item.id === Number(policyId));

  if (
    !policy ||
    !description ||
    !Number.isFinite(Number(amount)) ||
    Number(amount) <= 0
  ) {
    return res.status(400).json({
      message: "Invalid claim details",
    });
  }

  const claim = {
    id: Date.now(),
    policyId: policy.id,
    description,
    amount: Number(amount),
    status: "Under Review",
  };

  claims.push(claim);

  res.status(201).json(claim);
});

app.listen(5000, () => {
  console.log("InsureCore API running on port 5000");
});
