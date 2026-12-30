
import React from "react";
import PropTypes from "prop-types";

function Button(props) { 
  const { children, type = "submit", variant = "primary" } = props;
  
  const baseClasses = "h-12 rounded-md text-sm w-full cursor-pointer hover:scale-105";

  const variantClasses = { 
    primary: "bg-primary text-white",
    secondary: "bg-gray-05 text-gray-02",
  };
  
  const finalClasses = `${baseClasses} ${variantClasses[variant] || variantClasses.primary}`;
 
  return ( 
    <> 
      <button className={finalClasses} type={type}>
        {children}
      </button>
    </>
  );
}

Button.propTypes = {
  children: PropTypes.node,
  type: PropTypes.oneOf(["submit", "button", "reset"]),
  variant: PropTypes.oneOf(["primary", "secondary"]),
};

export default Button;
