import * as React from "react";
import './SubTabComponent.css';

interface SubTabComponentProps {
    context: unknown;
}

interface Field {
    label: string;
    type: "text" | "date" | "number";
}

const tabFieldMap: Record<string, Field[]> = {
    General: [{ label: "Project Name", type: "text" }],
    Financials: [
        { label: "Budget", type: "text" },
        { label: "Actual Cost", type: "text" },
        { label: "Expenses", type: "text" },
        { label: "Billing Amount", type: "text" },
        { label: "Shipping Amount", type: "text" },
        { label: "Billing Date", type: "date" },
        { label: "Shipping Date", type: "date" }
    ],
    Timeline: [
        { label: "Start Date", type: "date" },
        { label: "End Date", type: "date" }
    ]
};

const SubTabComponent = ({ context }: SubTabComponentProps) => {
    const [activeTab, setActiveTab] = React.useState("General");
    const [formData, setFormData] = React.useState<Record<string, string>>({});

    const handleInputChange = (label: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [label]: value
        }));
    };

    return (
        <div className="subtab-container">
            <div className="tab-buttons">
                {Object.keys(tabFieldMap).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`tab-button ${activeTab === tab ? 'active' : ''}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div>
                {tabFieldMap[activeTab].map((field, index) => (
                    <div key={index} className="field-wrapper">
                        <label>{field.label}</label>
                        <input
                            type={field.type}
                            value={formData[field.label] || ""}
                            onChange={(e) => handleInputChange(field.label, e.target.value)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SubTabComponent;
