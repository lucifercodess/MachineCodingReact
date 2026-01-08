export default Profile = ({ data, setData }) => {
  const { name, age, email } = data;

  function handleDataChange(e, item) {
    setData((prev) => ({
      ...prev,
      [item]: e.target.value,
    }));
    console.log(data);
  }
  return (
    <div>
      <div>
        <label htmlFor="">name: </label>
        <input
          type="text"
          placeholder="enter you name"
          value={name}
          onChange={(e) => handleDataChange(e, "name")}
        />
      </div>
      <div>
        <label htmlFor="">age: </label>
        <input
          type="number"
          placeholder="enter you age"
          value={age}
          onChange={(e) => handleDataChange(e, "age")}
        />
      </div>
      <div>
        <label htmlFor="">email: </label>
        <input
          type="email"
          placeholder="enter you email"
          value={email}
          onChange={(e) => handleDataChange(e, "email")}
        />
      </div>
    </div>
  );
};
