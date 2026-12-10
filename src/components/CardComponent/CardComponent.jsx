import { StyleNameProduct, WrapperCardStyle, WrapperDiscountText, WrapperPriceText, WrapperReportText } from "./style";
import { StarFilled } from "@ant-design/icons";
import logo from "../../assets/images/logo.png";
const CardComponent = () => {
  return (
    <WrapperCardStyle
      hoverable
      styles={{
        header: { width: "200px", height: "200px" },
        body: { padding: "12px" },
      }}
      variant="borderless"
      style={{ width: 200 }}
      cover={<img draggable={false} alt="example" src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png" />}>
      <img src={logo} style={{ width: "68px", height: "14px", position: "absolute", top: "0", left: "0", borderTopLeftRadius: "8px" }} />
      <StyleNameProduct>Iphone 17</StyleNameProduct>
      <WrapperReportText>
        <span>
          <span>4.96</span>
          <StarFilled style={{ fontSize: "10px", color: "yellow" }} />
        </span>
        <span>| Đã bán 1000+</span>
      </WrapperReportText>
      <WrapperPriceText>
        1.000.000 đ<WrapperDiscountText> -5%</WrapperDiscountText>
      </WrapperPriceText>
    </WrapperCardStyle>
  );
};

export default CardComponent;
