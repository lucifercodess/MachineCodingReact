import Interest from "./Interest";
import { useEffect, useState } from "react";
import Profile from "./Profile";
import Settings from "./Settings";

export default TabForm = () => {
  const [active, setActive] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    setSubmitted(true);
  }
  const [data, setData] = useState({
    name: "",
    age: "",
    email: "",
    interest: ["Music", "Coding", "Cricket"],
    theme: "light",
  });
  const tabs = [
    {
      name: "Profile",
      component: Profile,
    },
    {
      name: "Interest",
      component: Interest,
    },
    {
      name: "Settings",
      component: Settings,
    },
  ];

  const ActiveTabComponent = tabs[active].component;
  useEffect(() => {
    console.log(data);
  }, [data]);

  function handlePrev() {
    setActive(active - 1);
  }
  function handleNext() {
    setActive(active + 1);
  }

  if (submitted) {
    return <div>FORM HAS BEEN SUBMITTED SUCCESSFULLY</div>;
  }
  return (
    <div>
      <div className="heading-container">
        {tabs.map((tab, index) => {
          return (
            <span className="heading" onClick={() => setActive(index)}>
              {tab.name}
            </span>
          );
        })}
      </div>
      <div className="tab-body">
        <ActiveTabComponent data={data} setData={setData} />
      </div>
      <div>{active > 0 && <button onClick={handlePrev}>prev</button>}</div>
      <div>
        {active < tabs.length - 1 && <button onClick={handleNext}>next</button>}
      </div>
      <div>
        {active === tabs.length - 1 && (
          <button onClick={handleSubmit}>Submit</button>
        )}
      </div>
    </div>
  );
};
