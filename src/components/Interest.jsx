export default Interest = ({ data, setData }) => {
  const { interest } = data;

  function handleChange(e) {
    const { value, checked } = e.target;

    setData((prev) => ({
      interest: checked
        ? [...prev.interest, value]
        : prev.interest.filter((item) => item !== value),
    }));
  }
  return (
    <div>
      <div>
        <label htmlFor="">Music</label>
        <input
          type="checkbox"
          name="Music"
          value="Music"
          checked={interest.includes("Music")}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="">Cricket</label>
        <input
          type="checkbox"
          name="Cricket"
          value="Cricket"
          checked={interest.includes("Cricket")}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="">Games</label>
        <input
          type="checkbox"
          name="Games"
          value="Games"
          checked={interest.includes("Games")}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="">Coding</label>
        <input
          type="checkbox"
          name="Coding"
          value="Coding"
          checked={interest.includes("Coding")}
          onChange={handleChange}
        />
      </div>
      <div>
        <label htmlFor="">travelling</label>
        <input
          type="checkbox"
          name="Travelling"
          value="Travelling"
          checked={interest.includes("Travelling")}
          onChange={handleChange}
        />
      </div>
    </div>
  );
};
