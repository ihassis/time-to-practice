//import logo from './logo.svg';
import './index.css';

export const userData = {
        firstName: "Hamza",
        lastName:"LAMBARA",
        title:"Software Engineer"
    }
function User() {
  return (
    <div id="userdata">
     <h2>{userData.firstName} {userData.lastName}</h2>
     <p>{userData.title}</p>
    </div>
  );
}

export default User;
