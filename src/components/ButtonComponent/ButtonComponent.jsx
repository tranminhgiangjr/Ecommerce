import { SearchOutlined } from "@ant-design/icons";
import { Button } from "antd";
const ButtonComponent = ({ size, textButton, styleButton, ...rest }) => {
  return (
    <Button size={size} icon={<SearchOutlined />} style={styleButton} {...rest}>
      {textButton}
    </Button>
  );
};
export default ButtonComponent;
