import { Button, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
const ButtonInputSearch = (props) => {
  const { size, placeholder, textButton } = props;
  return (
    <div style={{ display: "flex" }}>
      <Input size={size} placeholder={placeholder} style={{ borderRadius: "0px", backgroundColor: "#fff", border: "none" }} />
      <Button
        size={size}
        icon={<SearchOutlined />}
        style={{ borderRadius: "0px", border: "none", backgroundColor: "rgb(13,92,182)", color: "#fff" }}>
        {textButton}
      </Button>
    </div>
  );
};
export default ButtonInputSearch;
