const Token = artifacts.require('Token');

const {
    TOKEN_DECIMALS, 
    TOKEN_NAME, 
    TOKEN_OWNER_BALANCE, 
    TOKEN_SYMBOL, 
    TOKEN_TOTAL_SUPPLY
} = process.env;

contract(Token, async ([account0, account1]) => {
    let tokenInstance;
    let founderAccount;

    before(async () => {
        tokenInstance = await Token.deployed();
        founderAccount = account0;
    });

    it('should have the decimals with value \'' + TOKEN_DECIMALS + '\'', async () => {
        const name = (await tokenInstance.decimals.call()).toString();
        
        assert.equal(name, TOKEN_DECIMALS);
    });

    it('should have the name \'' + TOKEN_NAME + '\'', async () => {
        const name = (await tokenInstance.name.call()).toString();
        
        assert.equal(name, TOKEN_NAME);
    });

    it('should have the symbol \'' + TOKEN_SYMBOL + '\'', async () => {
        const name = (await tokenInstance.symbol.call()).toString();
        
        assert.equal(name, TOKEN_SYMBOL);
    });

    it('should have the totalSupply \'' + TOKEN_TOTAL_SUPPLY + '\'', async () => {
        const name = (await tokenInstance.totalSupply.call()).toString();
        
        assert.equal(name, TOKEN_TOTAL_SUPPLY);
    });

    it('should call balanceOf and returns ' + TOKEN_OWNER_BALANCE + ' for founder wallet account address', async () => {
        const balance = (await tokenInstance.balanceOf.call(founderAccount)).toNumber();

        assert.equal(balance.valueOf(), TOKEN_OWNER_BALANCE);
    });

    it('should call balanceOf and returns 0 for other wallet account address', async () => {
        const balance = (await tokenInstance.balanceOf.call(account1)).toNumber();

        assert.equal(balance.valueOf(), 0);
    });

    it('should revert getSomeTokens above the launchpad balance', async () => {
        const launchPadBalance = await tokenInstance.launchPadBalance.call();

        try {
            await tokenInstance.getSomeTokens(launchPadBalance.addn(1), { from: account1 });
            assert.fail('getSomeTokens did not revert');
        } catch (error) {
            assert.include(error.message, 'Not enough launchpad balance');
        }
    });

    it('should approve then reset an allowance to 0', async () => {
        await tokenInstance.approve(account1, 4, { from: founderAccount });
        await tokenInstance.approve(account1, 0, { from: founderAccount });

        const allowance = (await tokenInstance.allowance.call(founderAccount, account1)).toNumber();

        assert.equal(allowance, 0);
    });

    it('should revert a transfer to the zero address', async () => {
        try {
            await tokenInstance.transfer('0x0000000000000000000000000000000000000000', 1, { from: founderAccount });
            assert.fail('transfer did not revert');
        } catch (error) {
            assert.include(error.message, 'Transfer to the zero address');
        }
    });
});
