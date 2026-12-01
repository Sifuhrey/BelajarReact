
import type { ComponentType } from 'react';
function withBorder<P extends object>(WrappedComponent: ComponentType<P>) {
    function NewComponent(props: P) {
        return (
            <div className="border-2 border-blue-500 p-2.5">
                <WrappedComponent {...props} />
            </div>
        );
    }

    // Helpful name in React DevTools
    NewComponent.displayName = `withBorder(${WrappedComponent.displayName || WrappedComponent.name || 'Component'
        })`;

    return NewComponent;
}
export default withBorder;