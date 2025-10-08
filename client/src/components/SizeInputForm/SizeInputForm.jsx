import React, { useState } from "react";
import styles from "./SizeInputForm.module.css";

const SizeInputForm = ({ onSaveSizes }) => {
  const [sizes, setSizes] = useState({
    shoulder_to_shoulder: "",
    shoulder_to_waist: "",
    waist_to_leg: "",
    around_waist: "",
    around_breast: "",
    unit: "cm", // Default unit
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSizes((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveSizes(sizes);
    alert("Sizes saved!"); // Placeholder feedback
  };

  return (
    <form onSubmit={handleSubmit} className={styles.sizeForm}>
      <h3>Custom Sizes (Optional)</h3>
      <div className={styles.formGroup}>
        <label>Unit:</label>
        <select name="unit" value={sizes.unit} onChange={handleChange}>
          <option value="cm">cm</option>
          <option value="inch">inch</option>
        </select>
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="shoulder_to_shoulder">Shoulder to Shoulder:</label>
        <input
          type="text"
          id="shoulder_to_shoulder"
          name="shoulder_to_shoulder"
          value={sizes.shoulder_to_shoulder}
          onChange={handleChange}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="shoulder_to_waist">Shoulder to Waist:</label>
        <input
          type="text"
          id="shoulder_to_waist"
          name="shoulder_to_waist"
          value={sizes.shoulder_to_waist}
          onChange={handleChange}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="waist_to_leg">Waist to Leg:</label>
        <input
          type="text"
          id="waist_to_leg"
          name="waist_to_leg"
          value={sizes.waist_to_leg}
          onChange={handleChange}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="around_waist">Around Waist:</label>
        <input
          type="text"
          id="around_waist"
          name="around_waist"
          value={sizes.around_waist}
          onChange={handleChange}
        />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="around_breast">Around Breast:</label>
        <input
          type="text"
          id="around_breast"
          name="around_breast"
          value={sizes.around_breast}
          onChange={handleChange}
        />
      </div>
      <button type="submit" className={styles.saveButton}>
        Save Sizes
      </button>
    </form>
  );
};

export default SizeInputForm;
