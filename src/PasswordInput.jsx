function PasswordInput() {
  // typing event
  const handleChange = (e) => {
    console.log("Typing:", e.target.value);
  };

  return (
    <div>
      <input
        type="password"
        placeholder="Enter password"
        onChange={handleChange}
      />
    </div>
  );
}

export default PasswordInput;