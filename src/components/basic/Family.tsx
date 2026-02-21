import React, { Children, cloneElement } from "react";

function Family(props: { lastName: string; children: React.ReactNode }) {
    return (
        <>
            <h2 className="scroll-m-20 text-2xl font-semibold tracking-tight" >Family {props.lastName}</h2>
            {Children.map(props.children, (child, i) => {
                if (React.isValidElement(child)) {
                    return cloneElement(child, { ...props, key: i });
                }
                return child;
            })}
        </>
    );
}

export default Family