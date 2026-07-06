function Form() {
  return (
    <div>
      <h1>Student Registration Form</h1>

      <form>
        <label>Name:</label><br />
        <input type="text" placeholder="Enter your name" />
        <br /><br />

        <label>Email:</label><br />
        <input type="email" placeholder="Enter your email" />
        <br /><br />

        <label>Age:</label><br />
        <input type="number" placeholder="Enter your age" />
        <br /><br />

        <label>Favorite Sport:</label><br />
        <input type="text" placeholder="Cricket" />
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      <hr />
    </div>
  );
}

export default Form;