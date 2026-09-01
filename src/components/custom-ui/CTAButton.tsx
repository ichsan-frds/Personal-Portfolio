import React from 'react';
import type { IconType } from 'react-icons';

interface CTAButtonProps {
    href: string;
    title: string;
    logo: IconType;
}

export const CTAButton: React.FC<CTAButtonProps> = ({ href, title, logo: Logo }) => {
    return (
        <a
            href={href}
            title={title}
            className="group inline-block w-8 h-8 sm:w-10 sm:h-10 shrink-0"
        >
            <Logo className="w-full h-full transform-gpu origin-center transition-transform duration-300 group-hover:scale-110" />
        </a>
    );
};