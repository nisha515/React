import { Badge } from "react-bootstrap";

const Badges = () => {
  return (
    <div>
      <h2 className="mb-3">Badges</h2>

      <h4>
        Example <Badge bg="primary">Primary</Badge>
      </h4>

      <h4>
        Example <Badge bg="success">Success</Badge>
      </h4>

      <h4>
        Example <Badge bg="danger">Danger</Badge>
      </h4>
    </div>
  );
};

export default Badges;
