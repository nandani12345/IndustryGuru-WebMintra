import React from "react";

const VendorLoginForm = ({ credentials, onChange, onSubmit, errors }) => (
  <form onSubmit={onSubmit}>
    <div className="mb-4">
      <label className="block text-xs font-semibold mb-1" style={{ color: "#2b2623" }}>
        Vendor Email
      </label>
      <input
        type="email"
        name="email"
        value={credentials.email}
        onChange={onChange}
        className="w-full px-3 py-2 border rounded-md"
        style={{ backgroundColor: "#faf9f7", borderColor: "#c0b4a3", color: "#1c1b19" }}
      />
      {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
    </div>

    <div className="mb-4">
      <label className="block text-xs font-semibold mb-1" style={{ color: "#2b2623" }}>
        Password
      </label>
      <input
        type="password"
        name="password"
        value={credentials.password}
        onChange={onChange}
        className="w-full px-3 py-2 border rounded-md"
        style={{ backgroundColor: "#faf9f7", borderColor: "#c0b4a3", color: "#1c1b19" }}
      />
      {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
    </div>

    <button type="submit" className="w-full py-2 rounded-md font-medium bg-indigo-600" style={{ color: "white" }}>
      Login as Vendor
    </button>
  </form>
);

export default VendorLoginForm;
