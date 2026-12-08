import { Card } from "antd";
import styled from "styled-components";
export const WrapperCardStyle = styled(Card)`
  width: 200px;
  & img {
    height: 200px;
    width: 200px;
  }
  position: relative;
`;
export const StyleNameProduct = styled.div`
  font-weight: 400;
  font-size: 12px;
  line-height: 16px;
  color: rgb(56, 56, 61);
`;
export const WrapperReportText = styled.div`
  font-size: 11px;
  color: rgb(128, 128, 137);
  display: flex;
  align-items: center;
  gap: 5px;
  margin: 8px 0 0;
`;
export const WrapperPriceText = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 1.6rem;
  color: rgb(255, 66, 78);
  font-weight: 500;
`;
export const WrapperDiscountText = styled.span`
  font-size: 1.2rem;
  color: rgb(255, 66, 78);
  font-weight: 500;
`;
