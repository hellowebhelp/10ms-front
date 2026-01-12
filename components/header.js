/**
 * Header section
 */
import Style from '../components/header.module.css'
import Image from 'next/image';
import Link from 'next/link';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
    InputGroupText,
    InputGroupTextarea,
} from "@/components/ui/input-group"

import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuIndicator,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    NavigationMenuViewport,
} from "@/components/ui/navigation-menu";

import { Button } from "@/components/ui/button";
import { IconName } from "react-icons/bs";
import { BsTelephoneFill } from "react-icons/bs";






const Header_main = () => {
    return (
        <>
            <section className={Style.header_ground}>
                <div className="custom_container">
                    <div className={Style.header_grid_ground}>
                        {/* logo */}
                        <div className={Style.logo_ground}>
                            <Link href="/">
                                <Image src={"https://cdn.10minuteschool.com/images/svg/10mslogo-svg.svg"} width={160} height={160} className={Style.logo__trop} alt='logo' />
                            </Link>
                        </div>

                        {/* search */}
                        <div className={Style.search__0s9op}>
                            <InputGroupInput placeholder="স্কিলস কোর্স, কিংবা স্কুল প্রোগ্রাম সার্চ করুন..." />
                        </div>

                        {/* menu */}
                        <div className={Style.menu_items__0s98}>
                            <NavigationMenu>
                                <NavigationMenuList>

                                    <NavigationMenuItem>
                                        <NavigationMenuTrigger>ক্লাস 6-12</NavigationMenuTrigger>
                                        <NavigationMenuContent className="items-center px-4 py-2 min-w-[220px] whitespace-nowrap">
                                            <NavigationMenuLink className="block px-3 py-3">এইচএসসি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">দশম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">নবম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">অষ্টম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">সপ্তম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">ষষ্ঠ শ্রেণি</NavigationMenuLink>
                                        </NavigationMenuContent>
                                    </NavigationMenuItem>

                                </NavigationMenuList>
                            </NavigationMenu>
                            <NavigationMenu>
                                <NavigationMenuList>

                                    <NavigationMenuItem>
                                        <NavigationMenuTrigger>ক্লাস 3-5</NavigationMenuTrigger>
                                        <NavigationMenuContent className="items-center px-4 py-2 min-w-[220px] whitespace-nowrap">
                                            <NavigationMenuLink className="block px-3 py-3">এইচএসসি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">দশম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">নবম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">অষ্টম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">সপ্তম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">ষষ্ঠ শ্রেণি</NavigationMenuLink>
                                        </NavigationMenuContent>
                                    </NavigationMenuItem>

                                </NavigationMenuList>
                            </NavigationMenu>
                            <NavigationMenu>
                                <NavigationMenuList>

                                    <NavigationMenuItem>
                                        <NavigationMenuTrigger>ক্লাস 1-8</NavigationMenuTrigger>
                                        <NavigationMenuContent className="items-center px-4 py-2 min-w-[220px] whitespace-nowrap">
                                            <NavigationMenuLink className="block px-3 py-3">এইচএসসি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">দশম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">নবম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">অষ্টম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">সপ্তম শ্রেণি</NavigationMenuLink>
                                            <NavigationMenuLink className="block px-3 py-3">ষষ্ঠ শ্রেণি</NavigationMenuLink>
                                        </NavigationMenuContent>
                                    </NavigationMenuItem>

                                </NavigationMenuList>
                            </NavigationMenu>
                        </div>

                        {/* login/lang/call */}
                        <div className={Style.login__9d8__ud}>

                            {/* Lang */}
                            <Button variant="ghost" className={Style.language__9d87}> EN </Button>

                            {/* number */}
                            <Button variant="ghost" className={Style.call__6eop0__hf}>
                                <Link href="/login"> <BsTelephoneFill fontSize={20} color='#1cab55' /><div className={Style.call__tu07}>16910</div> </Link>
                            </Button>

                            {/* login */}
                            <Button asChild className={Style.login_head_btn__908}>
                                <Link href="/login">লগ-ইন</Link>
                            </Button>

                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Header_main;