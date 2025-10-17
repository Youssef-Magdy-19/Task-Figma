// @ts-ignore
import cursor from "./assets/cursor.png";
// @ts-ignore
import frame from "./assets/Group 1410089203.png";
// @ts-ignore
import logo1 from "./assets/landingLogoDark 1.png";
// @ts-ignore
import logo2 from "./assets/halaqhLg 1.png";
// @ts-ignore
import logo3 from "./assets/Group 1410089371.png";
// @ts-ignore
import logo4 from "./assets/Group 1410089200.png";
// @ts-ignore
import abudhabi from "./assets/abu-dhabi 1.png";
// @ts-ignore
import arabicCoffe from "./assets/arabic-coffee 1.png";
// @ts-ignore
import arabicLang from "./assets/arabic-language 1.png";
// @ts-ignore
import arabicChar from "./assets/ا.png";

import { motion } from "framer-motion";

const App = () => {
  return (
    <section dir="rtl" className="bg-white py-[30px] mb-3 overflow-hidden">
      <motion.img
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2 }}
        src={abudhabi}
        alt="abu-dhabi"
        className="absolute hidden md:block left-[-.25%] top-[240px]"
      />
      <motion.img
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3 }}
        src={arabicCoffe}
        alt="arabic coffe"
        className="absolute hidden md:block right-[0] md:top-[480px] xl:top-[410px] 2xl:top-[385px]"
      />
      <motion.img
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        src={arabicLang}
        alt="arabic coffe"
        className="absolute hidden md:block lg:right-[50px] xl:right-[150px] md:top-[840px] lg:top-[800px] xl:top-[685px]"
      />

      <div className="w-[90%] md:w-[80%] lg:w-[77.5%] mx-auto py-10 text-center">
        {/* النص الصغير */}
        <motion.p
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#EF466F] font-bold  arif-text"
        >
          سابقون – التقنية برؤية عربية
        </motion.p>

        {/* العنوان */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="title Tajawal font-[800] text-[#626262] leading-[77px] md:leading-[85px] lg:leading-[93px] text-[45px] sm:text-[52px] md:text-[58px] lg:text-[64px]"
        >
          مستقبل علامتك التجارية يبدأ من هنا بدعم تقني،
          <span className="relative inline-block mx-2">
            <img
              src={frame}
              alt="frame"
              className="absolute top-[64%] left-1/2 w-[120%] sm:w-[130%] h-[120%] sm:h-[125%]  -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none"
            />
            <span className="relative text-[#33C5FF] z-10 px-[20px]">
              تفكير إبداعي
            </span>
            <img
              src={cursor}
              alt="cursor"
              className="absolute right-[-7.5%] bottom-[-73%] hidden md:block"
            />
          </span>
          ، وتنفيذ لا{" "}
          <span className="relative inline-block">
            يرضى
            <img
              src={arabicChar}
              alt="arabicChar"
              className="absolute w-3 top-4 left-[15%]"
            />
          </span>{" "}
          بأقل من التميز.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-5 lg:w-[700px] xl:w-[863px] mx-auto text-[20px] font-[400] font-[Cairo] tracking-[0] leading-[30px] text-[#777777]"
        >
          سابقون، شركة تقنية ناشئة بأيدي عربية قوية تنافس الشركات العالمية في
          تحويل أفكارك لحلول رقمية متكاملة، لدينا فريق يعرف كيف يدمج بين الخبرة
          العالية والرؤية الاستراتيجية مع استخدام أدوات الذكاء الاصطناعي بذكاء
          دون الاعتماد الكلي عليه لنضمن إنك دايماً سابق بخطوة.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="buttons mt-[42px] lg:mt-[50px] flex flex-col sm:flex-row items-center justify-center gap-[1rem]"
        >
          <button
            className="text-white cursor-pointer w-[80%] sm:w-[238px] font-[Cairo] text-[20px] leading-[30px] tracking-0 bg-[#33C5FF] hover:bg-blue-400 rounded py-[16px] px-[29px]"
            style={{ transition: ".3s ease-in-out" }}
          >
            اطلب استشارة مجانية
          </button>
          <button
            className="text-white cursor-pointer w-[80%] sm:w-[238px] font-[Cairo] text-[20px] leading-[30px] tracking-0 bg-[#9757D7] hover:bg-purple-500 rounded py-[16px] px-[29px]"
            style={{ transition: ".3s ease-in-out" }}
          >
            ابدأ مشروعك الآن
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="relative z-10 w-[100%] md:w-[85%] lg:w-[680px] xl:w-[730px] 2xl:w-[970px] mx-auto text-center mt-16"
        >
          <div className="lg:w-[680px] xl:w-[730px] 2xl:w-[970px] rotate-1 xl:rotate-2 lg:border border-[#DDE1E3] mx-auto lg:top-[10%] xl:top-[9%] 2xl:top-[5%] h-[150px] absolute"></div>
          <div className="lg:w-[680px] xl:w-[730px] 2xl:w-[970px] -rotate-1 xl:-rotate-2 lg:border border-[#DDE1E3] mx-auto lg:top-[10%] xl:top-[9%] 2xl:top-[5%] h-[150px] absolute"></div>
          <div className="border lg:border-0 border-[#DDE1E3] mx-auto  p-6 md:p-10">
            <p className="text-[16px] font-[500] font-[Cairo] leading-[22px] tracking-[-2%] text-[#626262] mb-4">
              النجاح لا يحتاج تقنيات وأدوات بقدر ما يحتاج فريق يفهمك، يفكر معك
              ويأسس طموحك ويبني مشروعك على المدى البعيد
            </p>

            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  transition: { delayChildren: 0.4, staggerChildren: 0.2 },
                },
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {[logo2, logo1, logo3, logo4].map((logo, i) => (
                <motion.img
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 30 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  src={logo}
                  alt={`logo${i}`}
                  className="h-10 md:h-12 object-contain mx-auto sm:mx-4 text-center"
                />
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default App;
