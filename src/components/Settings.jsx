import { useEffect } from "react";

export default Settings = ({ data, setData }) => {
  const { theme } = data;
  function handleChange(e) {
    setData((prev) => ({
      ...prev,
      theme: e.target.value,
    }));
  }
  useEffect(() => {
    console.log(data);
  }, [data]);
  return (
    <div>
      <div>
        <label htmlFor="">Dark</label>
        <input
          type="radio"
          name="dark"
          value="dark"
          id=""
          checked={theme === "dark"}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="">Light</label>
        <input
          type="radio"
          name="light"
          value="light"
          id=""
          checked={theme === "light"}
          onChange={handleChange}
        />
      </div>
    </div>
  );
};
