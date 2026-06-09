function SubmitButton() {
  return (
    <button
      onMouseEnter={() => console.log("mouse enter")}
      onMouseLeave={() => console.log("mouse leave")}
    >
      Submit Password
    </button>
  );
}

export default SubmitButton;