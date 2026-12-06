import { SearchOutlined } from "@ant-design/icons";
import InputComponent from "../InputComponent/InputComponent";
import ButtonComponent from "../ButtonComponent/ButtonComponent";
const ButtonInputSearch = (props) => {
  const { size, placeholder, textButton } = props;
  return (
    <div style={{ display: "flex" }}>
      <InputComponent size={size} placeholder={placeholder} styleInput={{ borderRadius: "0px", backgroundColor: "#fff", border: "none" }} />
      <ButtonComponent
        size={size}
        icon={<SearchOutlined />}
        styleButton={{ borderRadius: "0px", border: "none", backgroundColor: "rgb(25,92,182)", color: "#fff" }}
        textButton={textButton}></ButtonComponent>
    </div>
  );
};
export default ButtonInputSearch;
