CREATE TABLE `analytics` (
	`id` int AUTO_INCREMENT NOT NULL,
	`date` varchar(10) NOT NULL,
	`totalPV` int DEFAULT 0,
	`totalUV` int DEFAULT 0,
	`uniqueUsers` int DEFAULT 0,
	`topPages` text,
	`topReferrers` text,
	`deviceBreakdown` text,
	`geoBreakdown` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `analytics_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `pageViews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`sessionId` varchar(64) NOT NULL,
	`userId` int,
	`page` varchar(255) NOT NULL,
	`referrer` varchar(512),
	`userAgent` text,
	`country` varchar(100),
	`region` varchar(100),
	`city` varchar(100),
	`deviceType` varchar(50),
	`browser` varchar(100),
	`os` varchar(100),
	`timestamp` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `pageViews_id` PRIMARY KEY(`id`)
);
