import Icon from "./Icon";

export default function CampaignIllustration() {
  return (
    <div className="campaign-illustration" aria-hidden="true">
      <span className="campaign-illustration-orbit" />
      <div className="campaign-garment">
        <Icon name="shirt" size={76} />
      </div>
      <span className="campaign-heart">
        <Icon name="heart" size={25} filled />
      </span>
      <span className="campaign-hanger">
        <Icon name="hanger" size={30} />
      </span>
    </div>
  );
}
