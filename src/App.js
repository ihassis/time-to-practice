//import logo from './logo.svg';
import './index.css';
import CourseGoal from './CourseGoal';

function App() {
  return (
    <div id="app">
      <h1>TIME TO PRACTICE</h1>
      <h2>One course, many goals! 🎯</h2>
      <CourseGoal title="Learn React" description="In-depth." />
      <CourseGoal title="Master React" description="Becoming an expert." />
      
    </div>
  );
}

export default App;
