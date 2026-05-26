CREATE TABLE `diagnostico_leads` (
	`id` int AUTO_INCREMENT NOT NULL,
	`nome` text NOT NULL,
	`telefone` varchar(32) NOT NULL,
	`email` varchar(320) NOT NULL,
	`scoreTotal` int NOT NULL,
	`perfil` varchar(32) NOT NULL,
	`scoreRecepcao` int,
	`scoreConsulta` int,
	`scorePosAtendimento` int,
	`scoreEquipe` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `diagnostico_leads_id` PRIMARY KEY(`id`)
);
