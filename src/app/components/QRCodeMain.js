'use client';

import { useState, useEffect, useRef } from 'react';
import QRCodeStyling from 'qr-code-styling';

const FormInput = ({ label, type = "text", value, onChange, placeholder, ...props }) => (
    <div>
        <label className="block text-sm font-medium text-black mb-1">{label}</label>
        <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="text-black w-full px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            {...props}
        />
    </div>
);

const FormSlider = ({ label, value, onChange, min, max, step, unit }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label} <span className="text-gray-500">({value}{unit})</span></label>
        <input
            type="range"
            value={value}
            onChange={onChange}
            min={min}
            max={max}
            step={step}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
    </div>
);

const ColorPicker = ({ label, value, onChange }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
        <div className="relative w-12 h-12">
            <input type="color" value={value} onChange={onChange} className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer" />
            <div className="w-full h-full rounded-lg border border-gray-200" style={{ backgroundColor: value }}></div>
        </div>
    </div>
);

const SelectInput = ({ label, value, onChange, options }) => (
     <div>
        {label && <label className="block text-sm font-medium text-black mb-1">{label}</label>}
        <select 
            value={value} 
            onChange={onChange}
            className="text-black w-full px-3 py-2 bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
        >
            {options.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
            ))}
        </select>
    </div>
);

const FileInput = ({ label, onChange }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
        <input 
            type="file" 
            accept="image/png, image/jpeg, image/svg+xml"
            onChange={onChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
        />
    </div>
);


export default function QRCodeMain() {
    const [data, setData] = useState("https://example.com");
    const [size, setSize] = useState(300);
    const [displaySize, setDisplaySize] = useState(300);
    const [margin, setMargin] = useState(10);
    const [image, setImage] = useState(null);
    const [dotsColor, setDotsColor] = useState("#000000");
    const [backgroundColor, setBackgroundColor] = useState("#ffffff");
    const [dotsStyle, setDotsStyle] = useState('square');
    const [cornersSquareStyle, setCornersSquareStyle] = useState('square');
    const [cornersDotStyle, setCornersDotStyle] = useState('square');
    const [downloadExtension, setDownloadExtension] = useState('png');

    const previewPaneRef = useRef(null); 
    const qrCanvasRef = useRef(null); 
    const qrCodeInstanceRef = useRef(null);

    const dotsOptions = [
        { value: 'rounded', label: 'Rounded' }, { value: 'dots', label: 'Dots' }, { value: 'classy', label: 'Classy' }, { value: 'classy-rounded', label: 'Classy Rounded' }, { value: 'square', label: 'Square' }, { value: 'extra-rounded', label: 'Extra Rounded' },
    ];
    const cornerSquareOptions = [
        { value: 'dot', label: 'Dot' }, { value: 'square', label: 'Square' }, { value: 'extra-rounded', label: 'Extra Rounded' },
    ];
    const cornerDotOptions = [
        { value: 'dot', label: 'Dot' }, { value: 'square', label: 'Square' },
    ];

    useEffect(() => {
        const updateQrDisplaySize = () => {
            if (qrCanvasRef.current) { 
                const containerWidth = qrCanvasRef.current.offsetWidth;
                const newSize = Math.min(size, containerWidth - 40);
                setDisplaySize(newSize > 0 ? newSize : 0);
            }
        };
        updateQrDisplaySize();
        window.addEventListener('resize', updateQrDisplaySize);
        return () => window.removeEventListener('resize', updateQrDisplaySize);
    }, [size]);


    useEffect(() => {
        if (qrCanvasRef.current && displaySize > 0) { 
            const options = {
                width: displaySize,
                height: displaySize,
                data: data,
                margin: margin,
                image: image,
                dotsOptions: { color: dotsColor, type: dotsStyle },
                backgroundOptions: { color: backgroundColor },
                cornersSquareOptions: { type: cornersSquareStyle },
                cornersDotOptions: { type: cornersDotStyle },
                imageOptions: { crossOrigin: "anonymous", margin: 10 }
            };

            if (!qrCodeInstanceRef.current) {
                qrCodeInstanceRef.current = new QRCodeStyling(options);
                qrCodeInstanceRef.current.append(qrCanvasRef.current);
            } else {
                qrCanvasRef.current.innerHTML = "";
                qrCodeInstanceRef.current.update(options);
            }
        }
    }, [data, displaySize, margin, image, dotsColor, backgroundColor, dotsStyle, cornersSquareStyle, cornersDotStyle]);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => { setImage(reader.result); };
            reader.readAsDataURL(file);
        }
    };
    
    const onDownloadClick = () => {
        if (!qrCodeInstanceRef.current) return;
        qrCodeInstanceRef.current.update({ width: size, height: size });
        qrCodeInstanceRef.current.download({ extension: downloadExtension });
    };

    return (
        <main className="w-full max-w-6xl bg-white rounded-2xl  p-6 md:p-10 grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Controls Column */}
            <div className="flex flex-col space-y-6">
                <div className="text-center lg:text-left">
                    <h1 className="text-3xl font-bold text-gray-800">QR Code Generator</h1>
                    <p className="text-gray-500 mt-2">Create and customize your QR code with a live preview.</p>
                </div>
                
                <div className="space-y-4 p-6 bg-gray-50 rounded-lg border border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-700 border-b pb-2">Content & Size</h2>
                    <FormInput label="URL or Text" value={data} onChange={(e) => setData(e.target.value)} placeholder="Enter URL or text" />
                    <FormSlider label="Download Size" value={size} onChange={(e) => setSize(Number(e.target.value))} min="100" max="1000" step="10" unit="px" />
                    <FormSlider label="Margin" value={margin} onChange={(e) => setMargin(Number(e.target.value))} min="0" max="50" step="1" unit="px" />
                </div>

                 <div className="space-y-4 p-6 bg-gray-50 rounded-lg border border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-700 border-b pb-2">Colors</h2>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                        <ColorPicker label="Dots" value={dotsColor} onChange={(e) => setDotsColor(e.target.value)} />
                        <ColorPicker label="Background" value={backgroundColor} onChange={(e) => setBackgroundColor(e.target.value)} />
                    </div>
                </div>
                
                <div className="space-y-4 p-6 bg-gray-50 rounded-lg border border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-700 border-b pb-2">Style</h2>
                    <SelectInput label="Dots Style" value={dotsStyle} onChange={(e) => setDotsStyle(e.target.value)} options={dotsOptions} />
                    <SelectInput label="Corner Square Style" value={cornersSquareStyle} onChange={(e) => setCornersSquareStyle(e.target.value)} options={cornerSquareOptions} />
                    <SelectInput label="Corner Dot Style" value={cornersDotStyle} onChange={(e) => setCornersDotStyle(e.target.value)} options={cornerDotOptions} />
                </div>

                 <div className="space-y-4 p-6 bg-gray-50 rounded-lg border border-gray-200">
                    <h2 className="text-lg font-semibold text-gray-700 border-b pb-2">Logo</h2>
                    <FileInput label="Upload Logo" onChange={handleImageUpload} />
                    {image && <button onClick={() => setImage(null)} className="text-sm text-red-600 hover:text-red-800 transition">Remove Logo</button>}
                </div>
            </div>

            <div ref={previewPaneRef} className="flex flex-col items-center justify-between bg-gray-100 rounded-lg p-6 border-2 border-dashed border-gray-300 min-h-[350px] sm:min-h-[400px]">
                
                <h2 className="text-xl font-semibold text-gray-700 w-full text-center">Preview</h2>
                
              
                <div ref={qrCanvasRef} className="flex-grow flex items-center justify-center w-full my-4">
                  
                </div>
                
               
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full max-w-xs">
                    <SelectInput 
                        label=""
                        value={downloadExtension} 
                        onChange={(e) => setDownloadExtension(e.target.value)}
                        options={[
                            { value: 'png', label: 'PNG' }, { value: 'jpeg', label: 'JPEG' }, { value: 'webp', label: 'WEBP' }, { value: 'svg', label: 'SVG' }
                        ]}
                    />
                    <button onClick={onDownloadClick} className="w-full sm:w-auto px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition-transform transform hover:scale-105 whitespace-nowrap">
                        Download
                    </button>
                </div>
            </div>
        </main>
    );
};