function Student(props) {
  return (
    <div>
      <h2>Student Details</h2>
      <p>Name: {props.name}</p>
      <p>Course: {props.course}</p>
      <p>Faculty: {props.faculty}</p>
    </div>
  );
}

export default function App() {
  return (
    <Student
      name="Nagappa"
      course="ECE"
      faculty="Ramesh"
    />
  );
}
