import React from "react";

const ManufacturingPage = () => {
  return (
    <div className="px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] py-10">
      {/* Manufacturing Text Section */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-[#853c0f]">
          Manufacturing
        </h2>
        <p className="text-gray-700 leading-relaxed text-justify">
          Spanning five acres in Kotdwar, our new integrated electronics and
          optical-fiber campus features a 100,000 sq ft, fully air-conditioned
          production area that houses state-of-the-art SMT, MI, testing and
          packing lines. Ten Panasonic high-speed pick-and-place machines—each
          rated at 400,000 components per hour—drive a combined throughput
          unrivalled in the region, while our dedicated optical-fiber cable
          plant turns out up to 24-core cables on advanced colouring, buffering,
          sheathing and FTTH lines, delivering more than 400 km of finished
          fiber every day. Together, these capabilities position us as a
          one-stop manufacturing powerhouse for next-generation connectivity
          solutions.
        </p>
      </section>

      {/* Image Section */}
      <section>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {/* Image Box 1 */}
          <div className="bg-white border rounded-xl shadow-md overflow-hidden">
            <img
              src="/s1v.png"
              alt="SMT Line"
              className="w-full h-32 object-cover"
            />
            <div className="p-2 text-center">
              <h3 className="text-sm font-medium text-gray-800">SMT Line</h3>
            </div>
          </div>

          {/* Image Box 2 */}
          <div className="bg-white border rounded-xl shadow-md overflow-hidden">
            <img
              src="/w1c.png"
              alt="Optical Fiber"
              className="w-full h-32 object-cover"
            />
            <div className="p-2 text-center">
              <h3 className="text-sm font-medium text-gray-800">
                Optical Fiber Plant
              </h3>
            </div>
          </div>

          {/* Image Box 3 */}
          <div className="bg-white border rounded-xl shadow-md overflow-hidden">
            <img
              src="/fc8r.png"
              alt="Cable Manufacturing"
              className="w-full h-32 object-cover"
            />
            <div className="p-2 text-center">
              <h3 className="text-sm font-medium text-gray-800">
                Cable Manufacturing
              </h3>
            </div>
          </div>

          {/* Duplicate Images for 6 in total */}
          <div className="bg-white border rounded-xl shadow-md overflow-hidden">
            <img
              src="/s1v.png"
              alt="SMT Line"
              className="w-full h-32 object-cover"
            />
            <div className="p-2 text-center">
              <h3 className="text-sm font-medium text-gray-800">SMT Line</h3>
            </div>
          </div>

          <div className="bg-white border rounded-xl shadow-md overflow-hidden">
            <img
              src="/w1c.png"
              alt="Optical Fiber"
              className="w-full h-32 object-cover"
            />
            <div className="p-2 text-center">
              <h3 className="text-sm font-medium text-gray-800">
                Optical Fiber Plant
              </h3>
            </div>
          </div>

          <div className="bg-white border rounded-xl shadow-md overflow-hidden">
            <img
              src="/fc8r.png"
              alt="Cable Manufacturing"
              className="w-full h-32 object-cover"
            />
            <div className="p-2 text-center">
              <h3 className="text-sm font-medium text-gray-800">
                Cable Manufacturing
              </h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ManufacturingPage;
