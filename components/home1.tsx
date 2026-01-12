/**
 * Home 1 pages
 */
import Style from '../components/home1.module.css';
import Image from 'next/image';
import Title__img from '../components/images/Frame_1.jpeg';

import Link from 'next/link';

const Home1 = () => {
    return (
        <>
            <section className={Style.hero__897_ground}>
                <div className="custom_container">
                    <div className={Style.title__hero__9d87}>
                        <Image src={Title__img} className={Style.title_img__9d08} alt='banner' />
                    </div>

                    {/*  */}
                    <div className={Style.card__2_grid_idpo}>
                        <div className={Style.card_part__0ss987}>
                            <div className={Style.card__gdpol_1}>
                                <div className={Style.title__9drj34}>
                                    অনলাইন ব্যাচ ২০২৫ এর সকল কোর্সে ভর্তি চলছে!
                                </div>
                                <div className={Style.items__9djk}>
                                    <Link href={'/product'} className={Style.items__card__09}>
                                        <Image src="https://cdn.10minuteschool.com/images/image_6344663_1733036653015.png" alt='icon' width={70} height={70} />
                                        <div className={Style.card__title__098}>ক্লাস ৬,৭,৮</div>
                                    </Link>

                                    <Link href={'/'} className={Style.items__card__09}>
                                        <Image src="https://cdn.10minuteschool.com/images/9-10_1732778140427.png" alt='icon' width={70} height={70} />
                                        <div className={Style.card__title__098}>HSC ২৫, ২৬ </div>
                                    </Link>

                                    <Link href={'/'} className={Style.items__card__09}>
                                        <Image src="https://cdn.10minuteschool.com/images/ssc_1732778162589.png" alt='icon' width={70} height={70} />
                                        <div className={Style.card__title__098}>HSC ৭,৮</div>
                                    </Link>

                                    <Link href={'/'} className={Style.items__card__09}>
                                        <Image src="https://cdn.10minuteschool.com/images/image_6344663_1733036653015.png" alt='icon' width={70} height={70} />
                                        <div className={Style.card__title__098}>HSC ৬,৭</div>
                                    </Link>

                                </div>
                                <Link href="#" className={Style.link__0df86}>
                                    এইচএসসি ২৬-২৭ ফ্রি ক্লাস বুক করুন
                                </Link>

                            </div>
                        </div>
                        <div className={Style.card_part__0ss987}>

                            <div className={Style.card__gdpol_2}>
                                <div className={Style.title__9drj34}>
                                    অনলাইন ব্যাচ ২০২৫ এর সকল কোর্সে ভর্তি চলছে!
                                </div>
                                <div className={Style.items__9djk}>
                                    <Link href={'/'} className={Style.items__card__09}>
                                        <Image src="https://cdn.10minuteschool.com/images/SEJ_Live_Batch_new_2_1739180955021.png" alt='icon' width={70} height={70} />
                                        <div className={Style.card__title__098}>ক্লাস ৬,৭,৮</div>
                                    </Link>

                                    <Link href={'/'} className={Style.items__card__09}>
                                        <Image src="https://cdn.10minuteschool.com/images/IELTS-by-MS_1739183534497.png" alt='icon' width={70} height={70} />
                                        <div className={Style.card__title__098}>HSC ২৫, ২৬ </div>
                                    </Link>

                                    <Link href={'/'} className={Style.items__card__09}>
                                        <Image src="https://cdn.10minuteschool.com/images/IELTS-CBC_1737226553456.jpg" alt='icon' width={70} height={70} />
                                        <div className={Style.card__title__098}>HSC ৭,৮</div>
                                    </Link>

                                    <Link href={'/'} className={Style.items__card__09}>
                                        <Image src="https://cdn.10minuteschool.com/images/CEGC_1737226615398.jpg" alt='icon' width={70} height={70} />
                                        <div className={Style.card__title__098}>HSC ৬,৭</div>
                                    </Link>

                                </div>
                                <Link href="#" className={Style.link__0df86}>
                                    এইচএসসি ২৬-২৭ ফ্রি ক্লাস বুক করুন
                                </Link>

                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Home1;