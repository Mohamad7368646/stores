import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

const SizeGuideModal = ({ isOpen, onClose, category }) => {
  const sizeGuides = {
    fashion: {
      title: "دليل مقاسات الملابس",
      sizes: [
        { size: "S", chest: "84-88", waist: "64-68", hips: "90-94" },
        { size: "M", chest: "88-92", waist: "68-72", hips: "94-98" },
        { size: "L", chest: "92-96", waist: "72-76", hips: "98-102" },
        { size: "XL", chest: "96-100", waist: "76-80", hips: "102-106" },
        { size: "XXL", chest: "100-104", waist: "80-84", hips: "106-110" }
      ],
      headers: ["المقاس", "الصدر (سم)", "الخصر (سم)", "الورك (سم)"]
    },
    shoes: {
      title: "دليل مقاسات الأحذية",
      sizes: [
        { size: "36", us: "5.5", uk: "3.5", cm: "23" },
        { size: "37", us: "6.5", uk: "4.5", cm: "23.5" },
        { size: "38", us: "7.5", uk: "5.5", cm: "24" },
        { size: "39", us: "8.5", uk: "6.5", cm: "24.5" },
        { size: "40", us: "9", uk: "7", cm: "25" },
        { size: "41", us: "9.5", uk: "7.5", cm: "25.5" },
        { size: "42", us: "10", uk: "8", cm: "26" }
      ],
      headers: ["EU", "US", "UK", "الطول (سم)"]
    }
  };

  const guide = sizeGuides[category] || sizeGuides.fashion;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" data-testid="size-guide-modal">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold" data-testid="size-guide-title">{guide.title}</DialogTitle>
        </DialogHeader>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-pink-50">
                {guide.headers.map((header, index) => (
                  <th key={index} className="border border-gray-200 px-4 py-3 text-center font-semibold">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {guide.sizes.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  {Object.values(row).map((value, i) => (
                    <td key={i} className="border border-gray-200 px-4 py-3 text-center">
                      {value}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 p-4 bg-blue-50 rounded-lg">
          <h4 className="font-semibold mb-2">نصائح للقياس:</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• قيسي نفسك بملابس داخلية خفيفة</li>
            <li>• استخدمي شريط قياس مرن</li>
            <li>• إذا كان مقاسك بين مقاسين، اختاري المقاس الأكبر</li>
          </ul>
        </div>

        <Button onClick={onClose} className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-full" data-testid="close-size-guide">
          فهمت
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default SizeGuideModal;