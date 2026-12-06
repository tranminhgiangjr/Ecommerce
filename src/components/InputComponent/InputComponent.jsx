import { Input } from "antd";

const InputComponent = ({ size, placeholder, styleInput, ...rests }) => {
  return <Input size={size} placeholder={placeholder} style={styleInput} {...rests} />;
};
export default InputComponent;
