import { Checkbox, Rate } from "antd";
import { WrapperContent, WrapperLabelText, WrapperTextPrice, WrapperTextValue } from "./style";

const NavbarComponent = () => {
  const onChange = () => {};
  const renderContent = (type, options) => {
    switch (type) {
      case "text":
        return options.map((option) => {
          return <WrapperTextValue key={option}>{option}</WrapperTextValue>;
        });
      case "checkbox":
        return (
          <Checkbox.Group style={{ width: "100%", display: "flex", flexDirection: "column", gap: "12px" }} onChange={onChange}>
            {options.map((option) => {
              return (
                <Checkbox key={option.value} value={option.value}>
                  {option.label}
                </Checkbox>
              );
            })}
          </Checkbox.Group>
        );
      case "star":
        return options.map((option) => {
          return (
            <div key={option} style={{ display: "flex", alignItems: "center", gap: "4px" }}>
              <Rate style={{ fontSize: "12px" }} disabled defaultValue={option} />
              <span>từ {option} sao</span>
            </div>
          );
        });
      case "price":
        return options.map((option) => {
          return <WrapperTextPrice key={option}>{option}</WrapperTextPrice>;
        });

      default:
        return {};
    }
  };
  return (
    <div style={{ backgroundColor: "#fff" }}>
      <WrapperLabelText>Label</WrapperLabelText>
      <WrapperContent>{renderContent("text", ["Tủ lạnh", "TV", "Máy giặt"])}</WrapperContent>
      <WrapperContent>
        {renderContent("checkbox", [
          { value: "a", label: "A" },
          { value: "b", label: "B" },
        ])}
      </WrapperContent>
      <WrapperContent>{renderContent("star", [3, 4, 5])}</WrapperContent>
      <WrapperContent>{renderContent("price", ["dưới 40", "trên 50.0000"])}</WrapperContent>
    </div>
  );
};

export default NavbarComponent;
