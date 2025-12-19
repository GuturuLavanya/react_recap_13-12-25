
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';


function Customcard(props) {
  return (
    <Card 
          
          bg={'warning'.toLowerCase()}
          key={"warning"}
          text={"warning".toLowerCase() === 'light' ? 'dark' : 'white'}
          style={{ width: '20rem',height: '65rem'}}
          className="mb-2 w-23"
        >
      <Card.Img variant="top" src={props.product.image} />
      <Card.Body>
        <Card.Title>{props.product.title}</Card.Title>
        <Card.Text>
          {props.product.description}
        </Card.Text>
        <Button variant="success">{props.product.category}</Button>
      </Card.Body>
    </Card>
  );
}

export default Customcard;