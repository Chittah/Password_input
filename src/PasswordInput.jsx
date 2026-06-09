function PasswordInput() {
  return (
    <input
      type="password"
      onChange={(e) => console.log(e.target.value)}
    />
  );
}

export default PasswordInput;