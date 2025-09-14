export const Credit = () =>{
    return(
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Credits</h2>
          <p className="text-2xl font-bold text-yellow-600">250 Credits</p>
          <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
            <div
              className="bg-blue-500 h-3 rounded-full"
              style={{ width: "50%" }}
            ></div>
          </div>
          <button className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
            Redeem Credits
          </button>
        </div>
    )
}

export const Certificate = () =>{
    return(
        <div className="bg-white shadow-md rounded-lg p-6">
          <h2 className="text-lg font-semibold mb-4">Certificate</h2>
          <div className="border-2 border-dashed rounded-lg h-48 flex items-center justify-center text-gray-500">
            Certificate Preview
          </div>
          <button className="mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg">
            Download Certificate
          </button>
        </div>
    )
}