import * as React from "react";
import SubTabComponent from "./SubTabComponent";
import { createRoot, Root } from "react-dom/client";


import { IInputs, IOutputs } from "./generated/ManifestTypes";
export class SubTabsPCFcomponent implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private container!: HTMLDivElement;
    private root!: Root;
    private notifyOutputChanged!: () => void;
    private context!: ComponentFramework.Context<IInputs>;
    constructor() {
        // Empty
    }
    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
        state: ComponentFramework.Dictionary,
        container: HTMLDivElement
    ): void {
        this.context = context;
        this.notifyOutputChanged = notifyOutputChanged;
        this.container = container;

        this.root = createRoot(this.container);
        this.root.render(
            React.createElement(SubTabComponent, {
                context: this.context
            })
        );
    }



    public updateView(context: ComponentFramework.Context<IInputs>): void {
        // Add code to update control view
        this.context = context;
        this.root.render(
            React.createElement(SubTabComponent, {
                context: this.context
            })
        );
    }


    public getOutputs(): IOutputs {
        return {};
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
        this.root.unmount();    }
}
