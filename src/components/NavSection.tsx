import { Link } from "react-router-dom";

interface Props {
    header: string;
    children: string[];
}

/**
 * @description Navigation section consisting of a header and a list of child links
 * @prop
 */
const NavSection = ({
    header,
    children
}: Props) => {
    return (
        <li>
            <h2 className="text-2xl font-semibold underline">
                {header}
            </h2>
            <ul className="ml-6">
                {children.map(child => {
                    const href = `/${child.toLowerCase()}`;
                    return (
                        <li className="text-xl">
                            <Link to={href}>
                                {child}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </li>
    );
}

export default NavSection;