import { Button } from "antd";
const ButtonComponent = ({ size, textButton, styleButton, ...rest }) => {
  return (
    <Button size={size} style={styleButton} {...rest}>
      {textButton}
    </Button>
  );
};
export default ButtonComponent;
