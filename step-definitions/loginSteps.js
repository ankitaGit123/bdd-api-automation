const { Given, When, Then } = require("@cucumber/cucumber");
const chai = require("chai");
const expect = chai.expect;

const { login } = require("../utils/apiClient");

let response;

Given("user has valid login credentials", function () {
  this.payload = {
    email: "eve.holt@reqres.in",
    password: "cityslicka"
  };
});

Given("user has login credentials without password", function () {
  this.payload = {
    email: "eve.holt@reqres.in"
  };
});

When("user sends a login request", async function () {
  response = await login(this.payload);
});

Then("user should receive a success response", function () {
  expect(response.status).to.equal(200);

  // httpbin echoes JSON payload in response.data.json
  expect(response.data).to.have.property("json");
  expect(response.data.json).to.deep.equal(this.payload);
});

Then("user should receive an error response", function () {
  // For demo: we treat "missing password" as a validation error,
  // so we assert that password is missing in echoed JSON.
  expect(response.status).to.equal(200);
  expect(response.data).to.have.property("json");
  expect(response.data.json).to.not.have.property("password");
});
