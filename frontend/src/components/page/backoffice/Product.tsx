import React, { useEffect, useState } from "react";
import BackOffice from "../../BackOffice";
import MyModal from "../../MyModal";
import axios from "axios";
import config from "../../../config";
import { showConfirm, showError, showSuccess } from "../../../utils/sweetalert";
import { FaRegEdit } from "react-icons/fa";
import { TiDelete } from "react-icons/ti";
import { BiPlus } from "react-icons/bi";
import { LuFileSpreadsheet } from "react-icons/lu";

interface ProductType {
  id?: number;
  name: string;
  cost: number;
  price: number;
  img: string;
}

const Product = () => {
  const [showModal, setShowModal] = useState(false);
  const [showProduct, setShowProduct] = useState<ProductType[]>([]);
  const [product, setProduct] = useState<ProductType>({
    name: "",
    cost: 0,
    price: 0,
    img: "",
  });
  const [img, setImg] = useState<File | null>(null)

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await axios.get(
        config.ApiPath + "/api/list",
        config.headers(),
      );
      console.log(res);

      if (res.data.reslts !== undefined) {
        setShowProduct(res.data.reslts);
      }
    } catch (error) {
      const err = error as Error;
      showError(err.message);
    }
  };

  const handleEdit = (item: ProductType) => {
    setProduct(item); 
    setShowModal(true);
};

  const handleRemove = async (id: number, name: string) => {
    try {
      const confirm = await showConfirm(
        "ยืนยันการลบ",
        `คุณต้องการลบรายการ ${name} ใช่หรือไม่?`,
      );

      if (confirm) {
        const res = await axios.delete(
          config.ApiPath + "/api/remove/" + id,
          config.headers(),
        );

        if (res.data.message === "success") {
          showSuccess("ลบข้อมูลเรียบร้อยแล้ว");
          fetchData();
        }
      }
    } catch (error) {
      const err = error as Error;
      showError(err.message);
    }
  };

  const handleSave = async () => {
    try {
      const data = {
        ...product,
        img: "",
      };
      let res;
      if (product.id === undefined) {
       res = await axios.post(config.ApiPath + "/api/create",data, config.headers(),);
      }else{
       res = await axios.put(config.ApiPath + "/api/update/"+data.id,data,config.headers())
      }
      if (res.data.message === "success") {
        showSuccess("Save Product sucess");
        setShowModal(false);
        fetchData();
      }
    } catch (error) {
      const err = error as Error;
      showError(err.message);
    }
  };
  const clearForm = () => {
    setProduct({
      id : undefined,
      name: "",
      cost: 0,
      price: 0,
      img: "",
    });
    setShowModal(true);
  };
  return (
    <div>
      <BackOffice>
        <div className="max-w-7xl mx-auto p-6">
          {/* Header Section */}

          <div className="flex justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                {/* <span className="w-2 h-8 bg-blue-600 rounded-full"></span> */}
                จัดการสินค้า
              </h1>
              <p className="text-gray-500 text-sm ">
                จัดการข้อมูลสินค้าและสต็อกของคุณได้ที่นี่
              </p>
            </div>


          <div className="flex flex-wrap gap-4 p-4">
  {/* ปุ่มเพิ่มรายการใหม่ (เน้นความเด่น - Primary) */}
  <button
    onClick={clearForm}
    className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-md hover:shadow-indigo-200 active:scale-95 group"
  >
    <BiPlus size={20} />
    เพิ่มรายการใหม่
  </button>

  {/* ปุ่ม Import from Excel (เน้นความสะอาด - Secondary/Special) */}
  <button
    className="flex items-center justify-center gap-2 px-6 py-3 bg-white border-2 border-green-600 text-green-700 hover:bg-green-50 font-semibold rounded-xl transition-all duration-300 shadow-sm hover:shadow-green-100 active:scale-95 group"
  >
  <LuFileSpreadsheet  size={20} />
    Import from Excel
  </button>
</div>

          </div>

          {/* พื้นที่สำหรับใส่เนื้อหาอื่นๆ ในอนาคต */}
          <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                    ชื่อสินค้า
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                    ราคาทุน
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600">
                    ราคาขาย
                  </th>
                  <th className="px-6 py-4 text-sm font-semibold text-gray-600 text-center">
                    จัดการ
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {showProduct.length > 0 ? (
                  showProduct.map((item, index) => (
                    <tr
                      key={index}
                      className="hover:bg-blue-50/50 transition-colors group"
                    >
                      <td className="px-6 py-4 text-sm text-gray-700 font-medium">
                        {item.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {item.cost.toLocaleString()} บาท
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-bold">
                        {item.price.toLocaleString()} บาท
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center gap-2">
                          <button onClick={()=> handleEdit(item)} className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors">
                            <FaRegEdit size={28} />
                          </button>
                          <button
                            onClick={() => {
                              if(item.id === undefined) return
                              handleRemove(item.id,item.name)
                            }}
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                          >
                            <TiDelete size={34} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td className="px-6 py-12 text-center text-gray-400">
                      <div className="flex flex-col items-center gap-2">
                        <span className="text-4xl">📦</span>
                        <p>ไม่พบข้อมูลสินค้าในระบบ</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </BackOffice>
      <MyModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="เพิ่มสินค้าใหม่"
      >
        <div className="space-y-5">
          {/* ชื่อสินค้า */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              ชื่อสินค้า
            </label>
            <input
              type="text"
              value={product.name}
              placeholder="เช่น เสื้อยืด Oversize"
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* ราคา (วางคู่กัน) */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                ราคาทุน
              </label>
              <input
                type="number"
                value={product.cost === 0 ? "" : product.cost}
                placeholder="00"
                onChange={(e) =>
                  setProduct({ ...product, cost: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                ราคาขาย
              </label>
              <input
                type="number"
                value={product.price === 0 ? "" : product.price}
                placeholder="00"
                onChange={(e) =>
                  setProduct({ ...product, price: parseInt(e.target.value) })
                }
                className="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>
          </div>

          {/* อัปโหลดรูปภาพ */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              ภาพสินค้า
            </label>
            <div className="relative border-2 border-dashed border-gray-300 rounded-2xl p-4 hover:bg-gray-50 transition-colors group cursor-pointer">
              <input
                // onChange={e => setImg(e.target.files)}
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <div className="flex flex-col items-center justify-center space-y-2">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-gray-400 group-hover:text-blue-500 transition-colors"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span className="text-sm text-gray-500">
                  คลิกหรือลากไฟล์รูปภาพมาที่นี่
                </span>
              </div>
            </div>
          </div>

          {/* ปุ่มดำเนินการ */}
          <div className="pt-4 flex gap-3">
            <button
              disabled={!product.name || !product.cost || !product.price} // ถ้าค่าตัวใดตัวหนึ่งว่าง ปุ่มจะกดไม่ได้
              onClick={handleSave}
              className={`flex-1 px-4 py-3 font-bold rounded-xl transition-all  
                ${!product.name || !product.cost || !product.price
                ? "bg-gray-300 cursor-not-allowed"
                : product.id === undefined
                  ? "bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-100"
                  : "bg-orange-500 text-white hover:bg-orange-600 shadow-lg shadow-orange-100"
                }`}
            >
              {
                product.id === undefined ? "บันทึกสินค้า" : "แก้ไขสินค้า"
              }
            </button>
          </div>
        </div>
      </MyModal>
    </div>
  );
};

export default Product;
