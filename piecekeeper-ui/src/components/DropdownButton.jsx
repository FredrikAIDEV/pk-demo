function DropdownButton({ text, children }) {
    return (
        <div>
        <button className="dropdown-button">{text}</button>
        {children}
        </div>
    );
}

export default DropdownButton;