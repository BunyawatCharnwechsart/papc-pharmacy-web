/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import { QualityPharmacyPanel } from "./QualityPharmacyPanel";
import styles from "./SidebarTabsSection.module.css";

type TabId = "history" | "vision" | "committee" | "pharmacies" | "location";

interface MenuItem {
  id: TabId;
  label: string;
}

const MENU_ITEMS: MenuItem[] = [
  { id: "history", label: "ประวัติความเป็นมา" },
  { id: "vision", label: "วิสัยทัศน์และพันธกิจ" },
  { id: "committee", label: "คณะกรรมการบริหาร" },
  { id: "pharmacies", label: "รายชื่อร้านยาคุณภาพ" },
  { id: "location", label: "ติดต่อและสถานที่ตั้ง" },
];

const COMMITTEE_MEMBERS = [
  {
    image: "/images/committee/member1.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "คำอธิบาย",
  },
  {
    image: "/images/committee/member2.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "รองประธาน",
  },
  {
    image: "/images/committee/member3.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member4.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member5.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member6.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member7.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member8.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member9.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member10.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member11.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member12.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
  {
    image: "/images/committee/member13.png",
    name: "ชื่อ นามสกุล",
    role: "ตำแหน่ง",
    position: "กรรมการ",
  },
];

// Text copied verbatim from https://papc.pharmacycouncil.org/index.php?option=aboutus&subpage=history
function HistoryPanel() {
  return (
    <>
      <h2 className={styles.mainHeading}>ความเป็นมาของร้านยาคุณภาพ</h2>
      <div className={styles.histArticle}>
        <p>{"ร้านยาเป็นหน่วยหนึ่งของระบบสุขภาพที่อยู่ใกล้ชิดประชาชน ไม่เพียงแต่ทำหน้าที่ด้านการกระจายยาเท่านั้น แต่ยังมีบทบาทสำคัญเปรียบเสมือนเป็น "}<strong>{"“ที่พึ่งด้านสุขภาพของชุมชน”"}</strong>{" เป็นทางเลือกหนึ่งของประชาชนในการใช้บริการเมื่อมีอาการหรือเจ็บป่วยเบื้องต้น (common illness) นอกจากนี้ ร้านยายังเป็นแหล่งที่สามารถให้คำแนะนำในการดูแลสุขภาพตนเอง การแนะนำและส่งต่อไปยังแพทย์ผู้เชี่ยวชาญตามความเหมาะสม ประเทศไทยมีร้านยาจำนวนมาก และกระจายในเขตต่างๆทั่วประเทศ เป็นส่วนหนึ่งของระบบสาธารณสุข ส่วนใหญ่ร้านยาจะเปิดบริการช่วงเวลายาวและเปิดทุกวัน ยกเว้นบางร้าน อาจ เลือกปิดเป็นบางวัน ประชาชนจึงเข้าถึงบริการได้ง่าย ประกอบกับร้านยาเป็นหน่วยหนึ่งในภาคเอกชน การบริหารจัดการหรือการดำเนินการต่าง ๆ จึงสามารถช่วยประหยัดงบประมาณการคลังของรัฐในการดูแลสุขภาพของคนไทยซึ่งมีแนวโน้มที่เพิ่มมากขึ้นมาโดยตลอดได้ "}</p>
        <p>{"ในปี 2545-2546 มีการเสนอ (ร่าง) พรบ. ยา เพื่อปรับปรุง พรบ. ยา (พศ. 2510)เดิมที่ค่อนข้างล้าสมัย ใน (ร่าง)พรบ.ยาใหม่นี้มีมาตราหนึ่งที่กำหนดให้แพทย์เขียนใบสั่งยาให้ผู้ป่วยออกไปซื้อยาที่ร้านยา เพื่อแยกการตรวจรักษาออกจากการขายยา ให้มีความทันสมัยเทียบเคียงต่างประเทศ จุดที่ถูกโจมตีหนักที่สุดจากวิชาชีพใกล้เคียงที่เกี่ยวข้อง คือคุณภาพการให้บริการของร้านยามีความแตกต่างกัน ไม่มีมาตรฐาน และส่วนใหญ่ไม่มีเภสัชกรอยู่ปฏิบัติการ แม้ในขณะนั้นจะมีร้านยาที่เภสัชกรเป็นเจ้าของและอยู่ปฏิบัติการแล้วแต่ยังมีจำนวนไม่มากนัก ภาพลักษณ์ของร้านยาไม่ดีนักในสายตาของสังคมโดยรวม ทำให้สภาเภสัชกรรมในวาระนั้น(พศ. 2545-2547) ต้องพิจารณาเรื่องการพัฒนามาตรฐานร้านยา เพื่อยกระดับร้านยาโดยรวมให้ดีขึ้น ประกอบกับในระยะนั้นกระแสการพัฒนาคุณภาพเริ่มแรงขึ้นไม่ว่าจะเป็นในโรงพยาบาล หรือโรงงานอุตสาหกรรม ดังนั้นต้นปี 2545 สภาเภสัชกรรมจึงได้จัด "}<strong>{"\"โครงการพัฒนาและรับรองคุณภาพร้านยา\""}</strong>{"ขึ้น โดยมีแนวคิดมาจากรูปแบบร้านยาที่พึงประสงค์และเป็นไปตามมาตรฐานสากล แต่ให้เหมาะสมกับบริบทของประเทศไทย เพื่อพัฒนาร้านยาให้สามารถเป็นหน่วยบริการหนึ่งในเครือข่ายระบบบริการสุขภาพปฐมภูมิ ภายใต้การสร้างหลักประกันสุขภาพถ้วนหน้าซึ่งประชาชนทุกคนสามารถเข้าถึงบริการด้านสุขภาพได้ตามความจำเป็น เกณฑ์ในการประเมินรับรองคุณภาพร้านยาประกอบด้วย 5 ด้านด้วยกัน ด้านสถานที่ อุปกรณ์ บุคลากร การให้บริการเภสัชกรรมที่ดี การปฏิบัติตามกฎระเบียบ ตลอดจนการมีจรรยาบรรณทางวิชาชีพ ซึ่งผู้ยกร่างมาตรฐานและแนวทางการประเมินซึ่งยังใช้ติดต่อกันมาทุกวันนี้ คือ "}<strong>{"ผศ.ดร.มังกร ประพันธ์วัฒนะ"}</strong>{" ผู้ล่วงลับไปแล้ว "}<strong>{"มาตรฐานนี้มุ่งให้มีการให้บริบาลทางเภสัชกรรมเกิดขึ้นในร้านยา"}</strong>{" เพราะทุกคนตระหนักว่าร้านยาเป็นด่านหน้าของการให้บริการประชาชน ควรจะเปลี่ยนภาพลักษณ์ร้านยาให้เป็นสถานปฏิบัติวิชาชีพเภสัชกรรม มากกว่าการขายยาทั่วไป ในช่วงเวลานั้นแม้โครงการหลักประกันสุขภาพถ้วนหน้าจะเริ่มต้นมาได้ระยะหนึ่งแล้วก็ตาม แต่ประชาชนก็ยังนิยมมาใช้บริการร้านยาเมื่อเกิดอาการเจ็บป่วยในเบื้องต้นสูงถึง 60-80 % เภสัชกรในร้านยาจึงควรใช้ความรู้ในเชิงวิชาชีพให้บริการแก่ประชาชนผู้มาพึ่งพาร้านยา และเปลี่ยนทัศนคติของผู้มาใช้บริการว่ามิใช่เพียงการมาซื้อยา แต่เป็นการไปปรึกษาขอคำแนะนำในเรื่องการดูแลสุขภาพและการใช้ยาที่ถูกต้องจากเภสัชกร "}</p>
        <p>{"เมื่อเริ่มประเมินคุณภาพร้านยาในปี พ.ศ.2546 มีร้านยาสมัครเข้ามาทั้งหมด 111 ร้าน มีการทำความเข้าใจกันเรื่องมาตรฐานแต่ละข้อ "}<strong>{"ประเด็นที่ต้องทำความเข้าใจกันมากคือเรื่องการประเมินและรับรองคุณภาพ ไม่ใช่เรื่องการสอบได้หรือสอบตก แต่เน้นเรื่องการเรียนรู้และการพัฒนามากกว่า"}</strong>{" การให้บริการทางวิชาชีพให้ผู้มารับบริการตระหนักในบทบาทของเภสัชกรในการที่จะทำให้เกิดความปลอดภัยในการใช้ยา ในครั้งนั้นมีร้านที่ได้รับการประเมินและผ่านการรับรองเพียง 26 ร้าน ซึ่งได้เข้ารับประทานโล่รางวัลและเกียรติบัตรรับรองคุณภาพจาก พระวรวงศ์เธอ พระองค์เจ้าโสมสวลี พระวรราชาทินัดดามาตุ เมื่อวันที่ 27 กันยายน 2546 นับเป็นจุดเริ่มต้นของการมีร้านยาคุณภาพในประเทศไทย "}</p>
        <p>{"อย่างไรก็ตามในช่วงเวลาต่อมา การดำเนินการเรื่องร้านยาคุณภาพ ยังไปไม่ได้ดีนัก เพราะมีการเข้าใจผิดว่าจะทำให้มีร้านยา 2 มาตรฐาน บ้างก็ว่าพัฒนาเข้าสู่มาตรฐานแล้วไม่ได้มีอะไรดีขึ้นกว่าร้านยาทั่วไป จะทำไปทำไม ก็เป็นเสมือนไก่เกิดก่อนไข่ หรือไข่เกิดก่อนไก่ ในช่วงนั้นสภาเภสัชกรรมได้มีการประสานกับสำนักงานหลักประกันสุขภาพแห่งชาติ ที่จะให้มีการทำโครงการบางอย่างร่วมกับร้านยาคุณภาพ แต่ถูกติงว่าจำนวนร้านยาคุณภาพยังมีไม่มากพอ เภสัชกรยังไม่ไปปฏิบัติการในร้านยาส่วนใหญ่ ในช่วงเวลาดังกล่าวเริ่มมีร้านยาเครือข่ายจากต่างประเทศเข้ามาเปิดสาขาและขยายอย่างรวดเร็ว และได้มาขอรับการประเมินและรับรองจากสภาเภสัชกรรมเพื่อเป็นร้านยาคุณภาพ แต่ความสนใจของร้านยาเดี่ยวที่มีเภสัชกรเป็นเจ้าของเองนั้นยังให้ความสนใจกันไม่มากนัก จนในที่สุดได้มีการตั้งเป้าเมื่อปีที่ผ่านมาว่า ในปี 2557 จะต้องมีร้านยาคุณภาพครบ 1,000 ร้าน ในขณะเดียวกันทีมสมาคมเภสัชกรรมชุมชนร่วมกับทีมสภาเภสัชกรรมและทีมสำนักงานคณะกรรมการอาหารและยาได้ออกเยี่ยมพื้นที่กระตุ้นและชักชวนให้ร้านยาที่มีเภสัชกรเป็นเจ้าของให้เข้าร่วมโครงการร้านยาคุณภาพ โดยการชี้แจงให้เข้าใจว่าการเตรียมความพร้อมเข้าสู่มาตรฐานไม่ใช่เรื่องยากแต่อย่างใด เพียงปรับสิ่งที่มีหรือทำอยู่แล้วไม่มากนัก ขณะเดียวกันก็ประสานกับสำนักงานหลักประกันสุขภาพถ้วนหน้าให้ร้านยาคุณภาพ เข้าร่วมทำโครงการกับ สปสช การเพิ่มจำนวนร้านยาคุณภาพให้มากขึ้นและกระจายไปในทุกจังหวัดได้มากเพียงใดก็จะเป็นผลดีในการเปลี่ยนภาพลักษณ์ในอดีต เป็นที่ยอมรับกันแล้วว่าร้านยาเป็นเสมือนด่านหน้าที่ประชาชนมาใช้บริการก่อนเมื่อเกิดการเจ็บป่วย เพราะเข้าถึงง่าย ใกล้บ้าน ไม่มีข้อจำกัดเรื่องเวลา มีเวลาพูดคุยปรึกษาเรื่องสุขภาพได้มาก ดังนั้นหากเภสัชกรที่ร้านยาให้บริการใกล้ชิดประชาชนและทำให้ผู้มาใช้บริการหรือสังคมโดยรวมเกิดความเชื่อมั่นและศรัทธาได้มากเพียงใด ก็จะเป็นผลดีต่อวิชาชีพโดยรวมมากขึ้นเท่านั้น ดังที่เคยมีคนเปรียบเทียบว่าร้านยาเป็นเสมือนเรือธงของวิชาชีพ "}</p>
        <p>{"ผ่านไป 12 ปี จากปี พ.ศ. 2546 มาถึง ปี พ.ศ. 2558 ขณะนี้มีร้านยาคุณภาพมากกว่า 1,000 ร้านแล้ว เราใช้เวลาพอสมควรที่จะพิสูจน์ให้สังคมโดยรวมเห็นว่าเรามีความตั้งใจจริงในการพัฒนาร้านยาให้เป็นสถานปฏิบัติวิชาชีพ โดยเฉพาะกับสำนักงานหลักประกันสุขภาพแห่งชาติ แต่ละขั้นตอนที่ผ่านมากว่าจะได้รับความไว้วางใจจากผู้บริหารระดับสูงของ สปสช นั้นไม่ใช่เรื่องง่าย อีกทั้งการเปลี่ยนทัศนคติของเภสัชกรเองก็ไม่ใช่เรื่องที่จะทำได้ในเวลาอันรวดเร็ว ต้องขอบคุณเภสัชกรเจ้าของร้านยาทุกท่านที่เข้าใจเจตนารมณ์และเข้าร่วมโครงการ นับว่าท่านมีส่วนสนับสนุนและผลักดันให้ \"ร้านยาคุณภาพ\" เติบโตมาได้ขนาดนี้ เภสัชกรรุ่นใหม่เริ่มให้ความสนใจกับการทำงานในร้านยามากขึ้นกว่าเดิม ส่วนหนึ่งเป็นเพราะภาพลักษณ์ที่เปลี่ยนไปนั่นเอง "}</p>
        <p>{"การประเมินและรับรองคุณภาพร้านยาจึงเป็นเสมือนเครื่องมือหนึ่งที่จะช่วยกระตุ้น ส่งเสริมและสนับสนุนให้ร้านยาเกิดแรงจูงใจที่จะพัฒนาตนเองให้มีระบบการบริบาลทางเภสัชกรรมที่มีคุณภาพก่อให้เกิดผลลัพธ์ที่ดีต่อสุขภาพ เป็นที่ยอมรับและเกิดความศรัทธาเชื่อถือจากประชาชนและสังคมโดยรวม "}</p>
        <h3 className={styles.histSubheading}>{"ปรัชญาของ “ร้านยาคุณภาพ”"}</h3>
        <p>{"ปรัชญาของ “ร้านยาคุณภาพ” คือ ร้านยาที่มีคุณภาพ จะเป็นสถานบริการในระดับปฐมภูมิ ที่เป็นที่พึ่งและทางเลือกของประชาชน ในการดูแลรักษาภาวะความเจ็บป่วยเบื้องต้นของตนเอง โดยมีบทบาทสำคัญในการสร้างความรู้ความเข้าใจในการใช้ยาที่ถูกต้อง และการดูแลรักษาสุขภาพ ควบคู่กับการให้บริการด้านยา และส่งเสริมให้เกิดการใช้ยาที่เหมาะสมในชุมชน "}</p>
        <h3 className={styles.histSubheading}>{"แนวคิดพื้นฐานของ “ร้านยาคุณภาพ”"}</h3>
        <p><img src="/images/history/drug_shop.jpg" alt="ร้านยาคุณภาพ" className={styles.histImageRight} />
        {" “ร้านยาคุณภาพ” คือ ร้านยาที่ผ่านการรับรองจากสภาเภสัชกรรม ว่ามีมาตรฐานการให้ “บริการด้านยาและสุขภาพที่ดี มีคุณภาพ” โดยมีการพัฒนามาตรฐานด้านต่างๆ มากกว่าเกณฑ์ที่สำนักงานคณะกรรมการอาหารและยากำหนดในกฎหมาย ทั้งนี้สภาเภสัชกรรมเป็นผู้ให้การรับรองคุณภาพดังกล่าว โดยมาตรฐานร้านยาที่ใช้ในการประเมินรับรอง เกิดจากการรวบรวมและทบทวนมาตรฐานที่เป็นสากลของประเทศต่างๆ ร่างมาตรฐานของสมาคมเภสัชกรรมชุมชน (ประเทศไทย) ร่างมาตรฐานของสำนักงานคณะกรรมการอาหารและยา การระดมสมองของนักวิชาการและเภสัชกรผู้ปฏิบัติงาน รวมทั้งการรวบรวมประสบการณ์แนวทางและรูปแบบการปฏิบัติจริงของเภสัชกรผู้ทรงคุณวุฒิ และเภสัชกรผู้มีความคิดสร้างสรรค์ในการพัฒนาจากทั่วประเทศ แล้วสังเคราะห์เป็นร่างมาตรฐานร้านยา โดยมีวัตถุประสงค์เพื่อใช้เป็นแนวทางในการดำเนินการให้เกิดการบริบาลทางเภสัชกรรมของผู้ประกอบวิชาชีพในร้านยา นั่นคือ เป็นการให้บริการที่ใช้ความรู้ ทักษะ ประสบการณ์ และความเชี่ยวชาญในวิชาชีพเภสัชกรรมแก่ประชาชนผู้รับบริการที่ร้านยา มุ่งให้ประชาชนปรับทัศนคติและเป้าหมายการมาร้านยาที่เพียงแค่การมาซื้อยา เป็นการไปปรึกษาขอคำแนะนำด้านสุขภาพที่ร้านยาซึ่งเป็นเสมือนด่านแรกของบริการสุขภาพในชุมชน "}</p>
        <p>{"ร้านยาคุณภาพ มีการบริการที่เน้นการบริการแบบวิชาชีพทั้งในส่วนของผลิตภัณฑ์ (Product service) และในส่วนของบริการข้อมูลและข้อแนะนำ (Information service) โดยร้านยาคุณภาพที่ผ่านการรับรองจากสภาเภสัชกรรมแล้ว จะให้บริการที่ดี มีคุณภาพ ในมาตรฐาน 5 ด้าน คือ "}</p>
        <ol><li>{"ด้านสถานที่ อุปกรณ์ และสิ่งสนับสนุนบริการ "}</li><li>{"ด้านการบริหารจัดการเพื่อคุณภาพ "}</li><li>{"ด้านการบริการเภสัชกรรมที่ดี "}</li><li>{"ด้านการปฏิบัติตามกฎ ระเบียบ และจริยธรรมจรรยาบรรณทางวิชาชีพ "}</li><li>{"ด้านการมีส่วนร่วมในชุมชน และสังคม "}</li></ol>
        <p>{"ร้านยาคุณภาพที่ดำเนินการตามมาตรฐานร้านยาจึงมีความแตกต่างจากร้านยาทั่วไป ทั้งในด้านภาพลักษณ์ สิ่งสนับสนุนในการให้บริการ การจัดรูปแบบของร้าน และการบริการที่มีคุณภาพของเภสัชกร ที่มีขั้นตอนการดูแลสุขภาพของผู้ป่วยอย่างเป็นระบบ (Pharmacist approach) เริ่มต้นจากการสัมภาษณ์ผู้ป่วย การคัดกรอง หรือการประเมินภาวะความเจ็บป่วยเบื้องต้น (Screening or pharmacy diagnosis) การแปลผลจากการตรวจร่างกาย (โดยแพทย์) และจากผลการตรวจทางห้องปฏิบัติการ เพื่อให้มีการจ่ายยาที่เหมาะสมกับผู้ป่วยแต่ละรายตามหลักฐานทางวิชาการ โดยมีการแนะนำที่ถูกต้องทั้งการใช้ยาและแนวทางการปฏิบัติตัว พร้อมมีการติดตามผลของการใช้ยา และคำนึงถึงอาการไม่พึงประสงค์ หรือปัญหาปฏิกิริยาระหว่างกันของยากับยา หรือผลิตภัณฑ์สุขภาพอื่นๆ เป็นการค้นหาแก้ไขและป้องกันปัญหาของการรักษาด้วยยา (Drug-therapy problem) ในรายที่จำเป็นต้องติดตามต่อเนื่องจะมีการบันทึก และให้คำแนะนำปรึกษาอย่างเป็นระบบที่ส่งผลให้การส่งต่อมีคุณภาพ นอกจากนี้ ร้านยาคุณภาพจะต้องมีการปฏิบัติที่สอดคล้องกับกฎหมายที่เกี่ยวข้อง มีการปฏิบัติที่เป็นไปตามจรรยาบรรณแห่งวิชาชีพ และมีบริการอื่นๆ ที่ช่วยส่งเสริมด้านสุขภาพ และมีบริการที่มีส่วนร่วมกับชุมชนโดยเฉพาะที่ร้านยาตั้งอยู่ "}</p>
        <p>{"การดำเนินการใดๆ เกี่ยวกับ “ร้านยาคุณภาพ” เป็นไปตามกฎหมาย “ข้อบังคับสภาเภสัชกรรม ว่าด้วยการรับรองคุณภาพการประกอบวิชาชีพเภสัชกรรมในร้านยา พ.ศ. 2546” ประกาศ ณ วันที่ 29 กรกฎาคม พ.ศ. 2546 ในสมัยที่ ภญ.รศ.ธิดา นิงสานนท์ เป็นนายกสภาเภสัชกรรม และมีการบริหารงานโดยสำนักงานรับรองคุณภาพร้านยา (ส.ร.ร.) หรือ The Office of Pharmacy Accreditation (Thailand) และมี ภก.กิตติ พิทักษ์นิตินันท์ เป็นผู้อำนวยการคนแรก ตามคำสั่งสภาเภสัชกรรมที่ 19/2546 เรื่อง แต่งตั้งผู้อำนวยการสำนักงานรับรองคุณภาพร้านยา (ส.ร.ร.) เมื่อวันที่ 26 กันยายน พ.ศ. 2546 และในปัจจุบันได้มีการแก้ไขข้อบังคับเพื่อให้สอดคล้องกับความเหมาะสมในบริบทคุณภาพร้านยาประกาศใช้เมื่อวันที่ 24 พฤศจิกายน พศ. 2558 "}</p>
        <h3 className={styles.histSubheading}>{"ป้ายสัญลักษณ์ ร้านยาคุณภาพ สภาเภสัชกรรม"}</h3>
        <div className={styles.histSymbol}>
        <div className={styles.histSymbolImage}><p><img src="/images/history/palogo.jpg" alt="ป้ายสัญลักษณ์ ร้านยาคุณภาพ สภาเภสัชกรรม" className={styles.histLogo} />
        <br />
        {" (รูปแสดงสัญลักษณ์ ร้านยาคุณภาพ) "}<br />
        {" ป้ายสัญลักษณ์นี้ เป็นเอกสิทธิของสภาเภสัชกรรม "}</p></div>
        <div>
        <p>{"เป็นรูป มือ 2 มือ ประคองจับเม็ดยาแคปซูล ที่มีสัญลักษณ์ Rx ทั้งหมดอยู่ภายในช่องตัวอักษร Q และมีข้อความว่า ร้านยาคุณภาพ สภาเภสัชกรรม (หรือ Accredited Pharmacy, Pharmacy Council) ตามแนวขอบตัวอักษร โดยแต่ละส่วนมีความหมาย ดังนี้ "}</p>
        <ul><li>{"มือ 2 มือ สื่อถึง การปกป้องคุ้มครองในการส่งมอบ "}</li><li>{"แคปซูลยามีอักษร Rx สื่อถึง ยาที่มีมาตรฐาน "}</li><li>{"ตัวอักษร Q สื่อถึง กระบวนการคุณภาพในการให้บริการ "}</li></ul>
        </div>
        </div>
      </div>
    </>
  );
}

function VisionMissionPanel() {
  return (
    <div className={styles.vmWrapper}>
      <div className={styles.vmCard}>
        <div className={styles.vmContentSide}>
          <div className={styles.vmIconBox}>
            <img
              src="/images/visionmission/Iconvisionmission1.png"
              alt="ไอคอนวิสัยทัศน์"
            />
          </div>
          <h3 className={styles.vmCardTitle}>วิสัยทัศน์</h3>
          <p className={styles.vmCardDesc}>
            เป็นองค์กรหลักในการรับรองมาตรฐานร้านยา
            เพื่อส่งเสริมให้ประชาชนเข้าถึงบริการเภสัชกรรมที่มีคุณภาพ ปลอดภัย
            และยั่งยืน
          </p>
        </div>
        <div className={styles.vmImageSide}>
          <img
            src="/images/visionmission/visionmission1.png"
            alt="ภาพประกอบวิสัยทัศน์สำนักงานรับรองร้านยาคุณภาพ"
            className={styles.vmCardImage}
          />
          <div className={styles.vmImageFade} aria-hidden="true" />
        </div>
      </div>

      <div className={styles.vmCard}>
        <div className={styles.vmContentSide}>
          <div className={styles.vmIconBox}>
            <img
              src="/images/visionmission/Iconvisionmission2.png"
              alt="ไอคอนพันธกิจ"
            />
          </div>
          <h3 className={styles.vmCardTitle}>พันธกิจ</h3>
          <p className={styles.vmCardDesc}>
            ตรวจประเมิน รับรอง และพัฒนาศักยภาพเภสัชกรชุมชน
          </p>
        </div>
        <div className={styles.vmImageSide}>
          <img
            src="/images/visionmission/visionmission2.png"
            alt="ภาพประกอบพันธกิจสำนักงานรับรองร้านยาคุณภาพ"
            className={styles.vmCardImage}
          />
          <div className={styles.vmImageFade} aria-hidden="true" />
        </div>
      </div>

      <div className={styles.vmCard}>
        <div className={styles.vmContentSide}>
          <div className={styles.vmIconBox}>
            <img
              src="/images/visionmission/Iconvisionmission3.png"
              alt="ไอคอนเป้าหมาย"
            />
          </div>
          <h3 className={styles.vmCardTitle}>เป้าหมาย</h3>
          <div className={styles.vmGoalList}>
            <p>1. ร้านยาทั่วไทยได้มาตรฐานเดียวกัน</p>
            <p>2. ประชาชนใช้ยาอย่างปลอดภัยและสมเหตุผล</p>
            <p>3. ลดความแออัดในโรงพยาบาลด้วยเครือข่ายร้านยา</p>
          </div>
        </div>
        <div className={styles.vmImageSide}>
          <img
            src="/images/visionmission/visionmission3.png"
            alt="ภาพประกอบเป้าหมายสำนักงานรับรองร้านยาคุณภาพ"
            className={styles.vmCardImage}
          />
          <div className={styles.vmImageFade} aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}

function CommitteePanel() {
  const chairman = COMMITTEE_MEMBERS[0];
  const members = COMMITTEE_MEMBERS.slice(1);

  return (
    <div className={styles.commSection}>
      <div className={styles.commHeader}>
        <h2>
          &quot;พัฒนาศักยภาพเภสัชกรไทยอย่างยั่งยืน
          <br />
          เพื่อความปลอดภัยด้านยาและสุขภาพของประชาชน&quot;
        </h2>
        <p>
          คณะกรรมการการศึกษาเภสัชศาสตร์บริหารงานโดยทีมสหวิชาชีพ
          เพื่อบูรณาการความรู้และประสบการณ์ในทุกด้าน
        </p>
      </div>

      <div className={styles.commChairmanRow}>
        <div className={`${styles.commCard} ${styles.commChairmanCard}`}>
          <div className={styles.commPhotoArea}>
            <img
              src={chairman.image}
              alt={`${chairman.name} - ประธานคณะกรรมการ`}
              className={styles.commMemberPhoto}
            />
          </div>
          <div className={styles.commNameArea}>
            <span className={styles.commMemberName}>{chairman.name}</span>
            <span className={styles.commMemberRole}>{chairman.role}</span>
            <span className={styles.commMemberPosition}>
              {chairman.position}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.commMembersRow}>
        {members.map((member, index) => (
          <div key={member.image} className={styles.commCard}>
            <div className={styles.commPhotoArea}>
              <img
                src={member.image}
                alt={`${member.name} - กรรมการลำดับที่ ${index + 2}`}
                className={styles.commMemberPhoto}
              />
            </div>
            <div className={styles.commNameArea}>
              <span className={styles.commMemberName}>{member.name}</span>
              <span className={styles.commMemberRole}>{member.role}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MapPinSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function PhoneSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MailSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#fff"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function LocationPanel() {
  return (
    <div className={styles.locSection}>
      <div className={styles.locContainer}>
        <div className={styles.locLeftColumn}>
          <img
            src="/images/location/location1.png"
            alt="เภสัชกรให้คำปรึกษาในร้านยาคุณภาพ"
            className={styles.locMainImage}
          />
          <div className={styles.locLeftText}>
            <h3>&quot;เหนือกว่าการจ่ายยา คือการบริบาลด้วยคุณภาพ&quot;</h3>
            <p>
              เราไม่ได้มองแค่ &apos;ยา&apos; แต่เรามองไปที่ &apos;คน&apos;
              เป้าหมายของเราคือการสร้างเครือข่ายร้านยาที่เป็นเสาหลักด่านแรกของระบบสาธารณสุขไทย
            </p>
          </div>
        </div>

        <div className={styles.locRightColumn}>
          <h2 className={styles.locRightTitle}>สำนักงานรับรองร้านยาคุณภาพ</h2>
          <div className={styles.locContactList}>
            <div className={styles.locContactItem}>
              <div className={styles.locContactIcon}>
                <MapPinSvg />
              </div>
              <div>
                <h4>ที่อยู่สำนักงานรับรองร้านยาคุณภาพ</h4>
                <p>
                  88/19 อาคารมหิตลาธิเบศร ชั้น 8 กระทรวงสาธารณสุข
                  <br />
                  ถ. ติวานนท์ อำเภอเมืองนนทบุรี นนทบุรี 11000
                </p>
              </div>
            </div>

            <div className={styles.locContactItem}>
              <div className={styles.locContactIcon}>
                <PhoneSvg />
              </div>
              <div>
                <h4>โทรศัพท์</h4>
                <p>02-591-9992 ต่อ 6 02-591-9996</p>
              </div>
            </div>

            <div className={styles.locContactItem}>
              <div className={styles.locContactIcon}>
                <MailSvg />
              </div>
              <div>
                <h4>อีเมล</h4>
                <p>papc@pharmacycouncil.org</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SidebarTabsSection() {
  const [activeTab, setActiveTab] = useState<TabId>("history");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIndex = (index + 1) % MENU_ITEMS.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIndex = (index - 1 + MENU_ITEMS.length) % MENU_ITEMS.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = MENU_ITEMS.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const nextItem = MENU_ITEMS[nextIndex];
      setActiveTab(nextItem.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      className={styles.historySection}
      aria-label="ข้อมูลสำนักงานรับรองร้านยาคุณภาพ"
    >
      <div className={styles.historyMenu}>
        <h3>
          &quot;ยกระดับร้านยาของคุณ...
          <br />
          สู่มาตรฐานคุณภาพที่ประชาชนไว้วางใจ&quot;
        </h3>
        <div
          role="tablist"
          aria-label="หัวข้อข้อมูลสำนักงานรับรองร้านยาคุณภาพ"
          aria-orientation="vertical"
          className={styles.menuList}
        >
          {MENU_ITEMS.map((item, index) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`sidebar-tab-${item.id}`}
                aria-selected={isActive}
                aria-controls={`sidebar-panel-${item.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(item.id)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`${styles.menuItem} ${isActive ? styles.active : ""}`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.historyContent}>
        {MENU_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <div
              key={item.id}
              role="tabpanel"
              id={`sidebar-panel-${item.id}`}
              aria-labelledby={`sidebar-tab-${item.id}`}
              hidden={!isActive}
            >
              {isActive && item.id === "history" && <HistoryPanel />}
              {isActive && item.id === "vision" && <VisionMissionPanel />}
              {isActive && item.id === "committee" && <CommitteePanel />}
              {isActive && item.id === "pharmacies" && <QualityPharmacyPanel />}
              {isActive && item.id === "location" && <LocationPanel />}
            </div>
          );
        })}
      </div>
    </section>
  );
}
