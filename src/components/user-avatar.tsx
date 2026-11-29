"use client";

import * as React from "react";
import { cn } from "../lib/utils";
import { Identicon } from "./identicon";

interface UserAvatarProps {
    uid: string;
    iconUrl?: string | null;
    size?: number;
    className?: string;
}

export function UserAvatar({
    uid,
    iconUrl,
    size = 64,
    className,
}: UserAvatarProps) {
    const [failed, setFailed] = React.useState(false);

    React.useEffect(() => {
        setFailed(false);
    }, [iconUrl]);

    if (iconUrl && !failed) {
        return (
            <img
                src={iconUrl}
                alt=""
                style={{ width: size, height: size }}
                className={cn(
                    "rounded-full object-cover shrink-0 max-w-none",
                    className,
                )}
                onError={() => setFailed(true)}
            />
        );
    }
    return <Identicon value={uid} size={size} className={className} />;
}
