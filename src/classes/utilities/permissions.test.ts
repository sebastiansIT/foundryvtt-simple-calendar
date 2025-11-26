import {canUser} from "./permissions";
import {jest, beforeEach, describe, expect, test} from '@jest/globals';

describe('Utilities Permissions Tests', () => {
    test('Can gamemaster', () => {
        const user = { id: "gamemaster", isGM: true }

        expect(canUser(user, {player: false, trustedPlayer: false, assistantGameMaster: false, users: undefined}))
        expect(canUser(user, {player: true, trustedPlayer: false, assistantGameMaster: false, users: undefined}))
        expect(canUser(user, {player: false, trustedPlayer: true, assistantGameMaster: false, users: undefined}))
        expect(canUser(user, {player: false, trustedPlayer: false, assistantGameMaster: true, users: undefined}))
        expect(canUser(user, {player: false, trustedPlayer: false, assistantGameMaster: false, users: ["player1"]}))
    })

    test('Can User', () => {
        // Mock for Foundry `game.user`
        let index = 1;
        const user = {id: 'qwe', isGM: false, hasRole: (roleName: string) => { 
            
            console.log("Rollname: " + roleName);
            let result = false;
            if (index == 0) result = roleName === 'NONE'
            if (index == 1) result = roleName === 'PLAYER'
            if (index == 2) result = roleName === 'TRUSTED'
            if (index == 3) result = roleName === 'ASSISTANT'
            index++;
            return result;
        }};

        // Test if user is undefined
        expect(canUser(null, {player: false, trustedPlayer: false, assistantGameMaster: false, users: undefined})).toBe(false);

        // Compare a no-role-user with a permission "Gamemaster only"
        expect(canUser(user, {player: false, trustedPlayer: false, assistantGameMaster: false, users: undefined})).toBe(false);

        // Compare a  with a permission "Player allowed"
        expect(canUser(user, {player: true, trustedPlayer: false, assistantGameMaster: false, users: undefined})).toBe(true);

        // Compare a  with a permission "trusted player allowed"
        expect(canUser(user, {player: false, trustedPlayer: true, assistantGameMaster: false, users: undefined})).toBe(true);

        // Compare a  with a permission "Assistant allowed"
        expect(canUser(user, {player: false, trustedPlayer: false, assistantGameMaster: true, users: undefined})).toBe(true);

        // Compare the user qwe with a permission for user with name 'qwe'
        expect(canUser(user, {player: false, trustedPlayer: false, assistantGameMaster: false, users: ['qwe']})).toBe(true);

        // Compare a unnamed user with a permission for user with name 'qwe'
        user.id = null;
        expect(canUser(user, {player: false, trustedPlayer: false, assistantGameMaster: false, users: ['qwe']})).toBe(false);

        console.log(index);
    });
});
