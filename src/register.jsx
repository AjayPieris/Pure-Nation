import React, { useState } from "react";

const initialState = {
  firstName: "",
  lastName: "",
  companyName: "",
  phoneNumber: "",
  email: "",
  country: "Sri Lanka",
  district: "",
  city: "",
  password: "",
  confirmPassword: "",
};

const initialErrors = {
  firstName: "",
  lastName: "",
  phoneNumber: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const Register = () => {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState(initialErrors);
  const [submitted, setSubmitted] = useState(false);

  // Validation logic
  const validate = (name, value) => {
    switch (name) {
      case "firstName":
        if (!value.trim()) return "First Name is required.";
        if (!/^[A-Za-z]+$/.test(value)) return "First Name should contain only letters.";
        return "";
      case "lastName":
        if (!value.trim()) return "Last Name is required.";
        return "";
      case "phoneNumber":
        if (!value.trim()) return "Phone Number is required.";
        if (!/^0\d{2} ?\d{3} ?\d{4}$/.test(value.replace(/\s/g, "")))
          return "Phone Number must be in format 071 234 5678.";
        return "";
      case "email":
        if (!value.trim()) return "Email is required.";
        // Simple email regex
        if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/.test(value))
          return "Invalid email address.";
        return "";
      case "password":
        if (!value) return "Password is required.";
        if (value.length < 6) return "Password must be at least 6 characters.";
        return "";
      case "confirmPassword":
        if (!value) return "Please confirm your password.";
        if (value !== form.password) return "Passwords do not match.";
        return "";
      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));

    // Validate on change
    if (name in errors) {
      setErrors((prev) => ({
        ...prev,
        [name]: validate(name, value),
      }));
    }
    // Special case: confirmPassword should revalidate if password changes
    if (name === "password" && form.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validate("confirmPassword", form.confirmPassword),
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (name in errors) {
      setErrors((prev) => ({
        ...prev,
        [name]: validate(name, value),
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Validate all fields
    const newErrors = {};
    Object.keys(errors).forEach((field) => {
      newErrors[field] = validate(field, form[field]);
    });
    setErrors(newErrors);

    // Check for any errors
    const hasErrors = Object.values(newErrors).some(Boolean);
    if (!hasErrors) {
      setSubmitted(true);
      // Submit form logic here (API call etc.)
      // Reset form if needed
      // setForm(initialState);
    }
  };

  return (
    <div className="form-container" style={styles.formContainer}>
      <h2 style={styles.heading}>Join Our Team!</h2>
      <div className="signin-link" style={styles.signinLink}>
        Already have an account?{" "}
        <a href="/signin" style={styles.signinAnchor}>
          Sign In here
        </a>
      </div>
      {submitted ? (
        <div style={{ color: "#0b3b75", textAlign: "center", margin: "2rem 0" }}>
          <h3>Registration Successful!</h3>
          <p>Thank you for joining PureNation.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="form-row" style={styles.formRow}>
            <div className="form-group" style={styles.formGroup}>
              <label>
                First Name <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                pattern="[A-Za-z]+"
                style={styles.input}
              />
              {errors.firstName && <span className="error" style={styles.error}>{errors.firstName}</span>}
            </div>
            <div className="form-group" style={styles.formGroup}>
              <label>
                Last Name <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                style={styles.input}
              />
              {errors.lastName && <span className="error" style={styles.error}>{errors.lastName}</span>}
            </div>
          </div>
          <div className="form-row" style={styles.formRow}>
            <div className="form-group" style={styles.formGroup}>
              <label>
                Company Name <span className="optional" style={styles.optional}>(Optional)</span>
              </label>
              <input
                type="text"
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                style={styles.input}
              />
            </div>
            <div className="form-group" style={styles.formGroup}>
              <label>
                Phone Number <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="tel"
                name="phoneNumber"
                value={form.phoneNumber}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                placeholder="071 234 5678"
                style={styles.input}
              />
              {errors.phoneNumber && <span className="error" style={styles.error}>{errors.phoneNumber}</span>}
            </div>
          </div>
          <div className="form-row" style={styles.formRow}>
            <div className="form-group" style={styles.formGroup}>
              <label>
                Email <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                style={styles.input}
              />
              {errors.email && <span className="error" style={styles.error}>{errors.email}</span>}
            </div>
            <div className="form-group" style={styles.formGroup}>
              <label>Country</label>
              <select
                name="country"
                value={form.country}
                onChange={handleChange}
                style={styles.input}
              >
                <option>Sri Lanka</option>
                <option>India</option>
                <option>Other</option>
              </select>
            </div>
          </div>
          <div className="form-row" style={styles.formRow}>
            <div className="form-group" style={styles.formGroup}>
              <label>District</label>
              <select
                name="district"
                value={form.district}
                onChange={handleChange}
                style={styles.input}
              >
                <option value="">Select District</option>
                <option>Colombo</option>
                <option>Gampaha</option>
                <option>Kandy</option>
              </select>
            </div>
            <div className="form-group" style={styles.formGroup}>
              <label>City</label>
              <select
                name="city"
                value={form.city}
                onChange={handleChange}
                style={styles.input}
              >
                <option value="">Select City</option>
                <option>Colombo</option>
                <option>Negombo</option>
                <option>Kandy</option>
              </select>
            </div>
          </div>
          <div className="form-row" style={styles.formRow}>
            <div className="form-group" style={styles.formGroup}>
              <label>
                Password <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                style={styles.input}
              />
              {errors.password && <span className="error" style={styles.error}>{errors.password}</span>}
            </div>
            <div className="form-group" style={styles.formGroup}>
              <label>
                Confirm Password <span style={{ color: "red" }}>*</span>
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                style={styles.input}
              />
              {errors.confirmPassword && <span className="error" style={styles.error}>{errors.confirmPassword}</span>}
            </div>
          </div>
          <button type="submit" style={styles.button}>Register</button>
        </form>
      )}
    </div>
  );
};

// Inline styles for demonstration (move to CSS or styled-components in production)
const styles = {
  formContainer: {
    maxWidth: 900,
    margin: "auto",
    background: "#fff",
    padding: 30,
    borderRadius: 10,
    boxShadow: "0 0 15px rgba(0,0,0,0.2)",
  },
  heading: {
    textAlign: "center",
    color: "#0b3b75",
  },
  signinLink: {
    textAlign: "center",
    marginBottom: 20,
    marginTop: 10,
  },
  signinAnchor: {
    color: "#0b3b75",
    textDecoration: "none",
    fontWeight: "bold",
  },
  formRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 20,
    marginBottom: 15,
  },
  formGroup: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: 10,
    border: "1px solid #ccc",
    borderRadius: 5,
    marginBottom: 4,
  },
  optional: {
    fontWeight: "normal",
    color: "#007bff",
    fontSize: "0.9em",
    marginLeft: 4,
  },
  error: {
    color: "red",
    fontSize: "0.8em",
    marginTop: 2,
    minHeight: 16,
  },
  button: {
    width: "100%",
    padding: 15,
    background: "#007bff",
    color: "white",
    fontSize: 16,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    marginTop: 10,
  },
};

export default Register;
