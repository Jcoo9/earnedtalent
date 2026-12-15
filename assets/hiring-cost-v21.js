// All calculations are local. No input values are sent or stored.
(function () {
  "use strict";
  var fields = ["salary", "months", "burden", "extra", "target", "miss"].map(function (name) { return document.getElementById("cost-" + name); });
  if (fields.some(function (field) { return !field; })) return;
  var results = ["payroll", "benefits", "one-time", "spend", "revenue"].map(function (name) { return document.getElementById("cost-" + name); });
  var error = document.getElementById("cost-error");
  var money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  function update() {
    var values = fields.map(function (field) { return field.valueAsNumber; });
    var invalid = fields.some(function (field, index) {
      var value = values[index];
      return !Number.isFinite(value) || value < Number(field.min) || value > Number(field.max) || (index === 1 && !Number.isInteger(value));
    });
    if (invalid) {
      error.textContent = "Enter a number in the permitted range in each field to calculate.";
      results.forEach(function (result) { result.textContent = "—"; });
      return;
    }
    error.textContent = "";
    var salary = values[0], months = values[1], burden = values[2], extra = values[3], target = values[4], miss = values[5];
    var payroll = salary * months / 12;
    var benefits = payroll * burden / 100;
    [payroll, benefits, extra, payroll + benefits + extra, target * miss / 100].forEach(function (value, i) {
      results[i].textContent = money.format(value);
    });
  }
  fields.forEach(function (field) { field.addEventListener("input", update); });
  document.getElementById("cost-reset").addEventListener("click", function () {
    fields.forEach(function (field) { field.value = field.defaultValue; });
    update();
  });
  update();
}());