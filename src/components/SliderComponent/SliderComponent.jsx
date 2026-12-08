import { Image } from "antd";
import SliderModule from "react-slick";

const Slider = SliderModule.default;
const SliderComponent = ({ arrImages }) => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 1000,
  };
  return (
    <Slider {...settings}>
      {arrImages.map((image) => {
        return <Image src={image} alt="slider" preview={false} width="100%" height="274px" />;
      })}
    </Slider>
  );
};

export default SliderComponent;
