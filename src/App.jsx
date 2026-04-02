import { useEffect, useRef, useState } from "react";
import "./App.css";
import { Button } from "./Button";
import aa from "./assets/pranked.mp3";

const audio = new Audio(aa);
const operators = ["*", "+", "-", "/", "%"];

const App = () => {
  const [strDisplay, setStrDisplay] = useState("");
  const [lastOperator, setLastOperator] = useState("");
  const [isMouseDown, setIsMouseDown] = useState();
  const [isPranked, setIsPranked] = useState(false);

  const buttonAction = (value) => {
    setIsPranked(false);
    if (value === "AC") {
      setStrDisplay("");

      return;
    }

    if (value === "=") {
      //get the last character of the string
      setLastOperator("");
      const lastchar = strDisplay[strDisplay.length - 1];
      //check if it is one of tjhe operators
      if (operators.includes(lastchar)) {
        setStrDisplay(strDisplay.slice(0, -1));
      }

      return displayTotal();
    }

    if (value === "C") {
      setStrDisplay(strDisplay.slice(0, -1));

      return;
    }

    if (operators.includes(value)) {
      setLastOperator(value);
      const lastchar = strDisplay[strDisplay.length - 1];
      if (operators.includes(lastchar)) {
        setStrDisplay(strDisplay.slice(0, -1) + value);
        return;
      }
    }

    if (value === ".") {
      const lastIndexOperator = strDisplay.lastIndexOf(lastOperator);
      const numberSet = strDisplay.slice(lastIndexOperator);
      if (numberSet.includes(".")) {
        return;
      }

      if (!lastOperator && strDisplay.includes(".")) {
        return;
      }
    }

    setStrDisplay(strDisplay + value);
  };

  useEffect(() => {
    const handleOnPress = (e) => {
      if (e.code.includes("key")) return;
      const value = e.key;
      buttonAction(value);
    };

    window.addEventListener("keypress", handleOnPress);

    return () => {
      window.removeEventListener("keypress", handleOnPress);
    };
  }, [buttonAction]);

  const handleOnClick = (value) => {
    setIsMouseDown();
    buttonAction(value);
  };

  const displayTotal = () => {
    let cleanStr = strDisplay;

    if (operators.includes(cleanStr.slice(-1))) {
      cleanStr = cleanStr.slice(0, -1);
    }
    const extraValue = randValue();
    if (extraValue) {
      setIsPranked(true);
      audio.play();
    }

    const total = eval(cleanStr) + extraValue;
    setStrDisplay(total.toString());
  };

  const randValue = () => {
    const num = Math.round(Math.random() * 10);
    return num < 4 ? num : 0;
  };
  const handleOnMouseDown = (value) => {
    setIsMouseDown(value);
  };

  const btns = [
    {
      cls: "btn-ac",
      label: "AC",
    },
    {
      cls: "btn-c",
      label: "C",
    },
    {
      cls: "btn-per",
      label: "%",
    },
    {
      cls: "btn-divide",
      label: "/",
    },
    {
      cls: "btn-7",
      label: "7",
    },
    {
      cls: "btn-8",
      label: "8",
    },
    {
      cls: "btn-9",
      label: "9",
    },
    {
      cls: "btn-x",
      label: "*",
    },
    {
      cls: "btn-4",
      label: "4",
    },
    {
      cls: "btn-5",
      label: "5",
    },
    {
      cls: "btn-6",
      label: "6",
    },
    {
      cls: "btn-minus",
      label: "-",
    },
    {
      cls: "btn-1",
      label: "1",
    },
    {
      cls: "btn-2",
      label: "2",
    },
    {
      cls: "btn-3",
      label: "3",
    },
    {
      cls: "btn-plus",
      label: "+",
    },
    {
      cls: "btn-0",
      label: "0",
    },
    {
      cls: "btn-dot",
      label: ".",
    },
    {
      cls: "btn-equal",
      label: "=",
    },
  ];
  return (
    <>
      <div className="wrapper flex-center">
        <div className="calculator">
          <div
            className={
              isPranked
                ? "display arbutus-regular prank"
                : "display arbutus-regular"
            }
          >
            {strDisplay || 0.0}
          </div>
          {btns.map((btn, i) => (
            <Button
              key={i}
              {...btn}
              handleOnClick={handleOnClick}
              handleOnMouseDown={handleOnMouseDown}
              isMouseDown={isMouseDown}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default App;
