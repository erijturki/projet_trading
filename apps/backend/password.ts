import bcrypt from "bcrypt";

const SALT_ROUNDS =10;

async function resetPassword(newPassword: string, userEmail: string): Promise<void> {
	const hash = await bcrypt.hash(newPassword, SALT_ROUNDS);
	console.log('nv mdp :', newPassword);
	console.log('hash généré :', hash);
	console.log('reqyete sql à executer');
	console.log(`UPDATE "tbl_users" SET password = '${hash}' WHERE email = '${userEmail}';`);
}
resetPassword('admin1234', 'admin@gmail.com');