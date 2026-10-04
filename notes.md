interface:
categories: all, almusal, tanghalian, hapunan, meryenda
--
type: all, dessert, soup-based, fried, with vegetables
---
# Dish #1  
* name
* category
* estimatedCost
* ingredientsCount
---
# Dish #2  
* name
* category
* estimatedCost
* ingredientsCount
--- 
> give the user categories
1. almusal
2. hapunan at tanghalian
3. instant meals 
> when the user clicks one of the given categories 
<br> give them options

1. show the full ingredients
2. budget your ingredients [ game ]
---
1. show the full ingredients
* has alr a layout
---
2. budget your ingredients [ game ]
* still thinking about it

---
# Manual Test Checklist

### DL-01 Dish list updates correctly by subcategory
Steps:
1. Click a main category.
2. Click one subcategory under it.

Expected Result:
- Every visible dish matches selected main category and subcategory.
- Unrelated dishes are hidden.

Actual Result:
-

Status:
- PASS / FAIL

Notes:
-

---
### SW-01 Switching category resets subcategory
Steps:
1. Pick a main category and subcategory.
2. Switch to a different main category.

Expected Result:
- Old subcategory selection is cleared.
- New subcategory list matches the new main category.
- Dish list matches the new category flow.

Actual Result:
-

Status:
- PASS / FAIL

Notes:
-

---
### HM-01 Home resets full list
Steps:
1. Select any main category and subcategory.
2. Click Home.

Expected Result:
- All dishes are shown again.
- Category and subcategory state return to default.

Actual Result:
-

Status:
- PASS / FAIL

Notes:
-

---
A FEATURE WHEN A DISH IS NEEDED TO BUY FROM IT'S 100% PRICE FOR EXAMPLE CANNED GOODS OR HAS A FIXE AMOUNT THAT CANT BE ALTER
