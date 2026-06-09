function SubmitButton() {
  const handleMouseEnter = () => {
    console.log("Mouse entered button");
  };

  const handleMouseLeave = () => {
    console.log("Mouse left button");
  };

  return (
    <div>
      <button
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        Submit Password
      </button>
    </div>
  );
}

export default SubmitButton;