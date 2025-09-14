import { FaArrowRight } from "react-icons/fa";

const NewsCard = ({ data }) => {

    return (
        <div className="w-full  p-2">
            <div className="bg-white shadow-md rounded-lg overflow-hidden flex flex-col h-full">

                {/* Thumbnail */}
                <div className="relative">
                    <span className="absolute top-3 left-0 bg-blue-800 text-white text-xs px-3 py-1 rounded">
                        {(data?.category)? data?.category: "news"}
                    </span>
                    <img
                        src={data?.image}
                        alt="Top Agronomist Dies"
                        className="w-full h-48 object-cover"
                        onError={(e) => (e.currentTarget.src = "https://placehold.co/600x400")}
                    />
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col justify-between flex-1">
                    <ul className="text-gray-500 text-sm mb-2">
                        <li>{new Date(data?.publish_date).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase()}</li>
                    </ul>
                    <h6 className="text-lg font-semibold mb-2 hover:text-red-600 transition-colors">
                        <a href={data?.url} target="_blank"> {data?.title}</a>
                    </h6>
                    <p className="text-gray-600 text-sm">
                        {data?.text?.length > 100
                            ? data.text.slice(0, 100) + "..."
                            : data?.text}          </p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between bg-gray-100 px-4 py-2">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                        <img
                            src="https://www.pngitem.com/pimgs/m/150-1503945_transparent-user-png-default-user-image-png-png.png"
                            alt="Reporter"
                            className="w-6 h-6 rounded-full"
                        />
                        <span>{data?.author}</span>
                    </div>
                    <a href={data?.url} target="_blank" className="text-red-600 hover:text-red-800">
                        <FaArrowRight />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default NewsCard;
